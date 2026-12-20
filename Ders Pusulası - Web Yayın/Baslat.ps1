$ErrorActionPreference = 'Stop'
$appRoot = $PSScriptRoot
$htmlPath = Join-Path $appRoot 'docs\index.html'
$dataPath = Join-Path $appRoot 'data.json'

if (-not (Test-Path -LiteralPath $htmlPath)) {
    throw "Uygulama HTML dosyasi bulunamadi: $htmlPath"
}

if (-not (Test-Path -LiteralPath $dataPath)) {
    $examplePath = Join-Path $appRoot 'data-save.json'
    if (-not (Test-Path -LiteralPath $examplePath)) { throw "Baslangic veri sablonu bulunamadi: $examplePath" }
    Copy-Item -LiteralPath $examplePath -Destination $dataPath
}

$portProbe = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Loopback, 0)
$portProbe.Start()
$port = ([System.Net.IPEndPoint]$portProbe.LocalEndpoint).Port
$portProbe.Stop()

$listener = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Loopback, $port)
$listener.Start()
$url = "http://127.0.0.1:$port/"
Write-Host ''
Write-Host 'DERS PUSULASI | BETA 1.0' -ForegroundColor Green
Write-Host "Uygulama klasoru : $appRoot"
Write-Host "Kayit dosyasi    : $dataPath"
Write-Host "Tarayici adresi  : $url"
Write-Host 'Bu yerel uygulama internet kullanmaz.'
Write-Host 'Bu pencere acik kaldigi surece uygulama calisir.'
Write-Host 'Kapatmak icin Ctrl+C basin.' -ForegroundColor Yellow
Write-Host ''
Start-Process $url

try {
    while ($true) {
        $client = $listener.AcceptTcpClient()
        $stream = $client.GetStream()
        try {
            $headerBuffer = [System.IO.MemoryStream]::new()
            while ($headerBuffer.Length -lt 65536) {
                $nextByte = $stream.ReadByte()
                if ($nextByte -lt 0) { break }
                $headerBuffer.WriteByte([byte]$nextByte)
                if ($headerBuffer.Length -ge 4) {
                    $headerText = [System.Text.Encoding]::ASCII.GetString($headerBuffer.ToArray())
                    if ($headerText.EndsWith("`r`n`r`n")) { break }
                }
            }
            $headerText = [System.Text.Encoding]::ASCII.GetString($headerBuffer.ToArray())
            $lines = $headerText -split "`r`n"
            $requestLine = $lines[0] -split ' '
            $method = $requestLine[0]
            $route = $requestLine[1]
            $contentLength = 0
            foreach ($line in $lines) {
                if ($line -match '^Content-Length:\s*(\d+)') { $contentLength = [int]$Matches[1] }
            }
            $bodyBytes = [byte[]]::new($contentLength)
            $bodyOffset = 0
            while ($bodyOffset -lt $contentLength) {
                $readCount = $stream.Read($bodyBytes, $bodyOffset, $contentLength - $bodyOffset)
                if ($readCount -le 0) { throw 'Request body ended before its content length.' }
                $bodyOffset += $readCount
            }

            $status = 200
            $reason = 'OK'
            if ($method -eq 'GET' -and $route -eq '/') {
                $bytes = [System.IO.File]::ReadAllBytes($htmlPath)
                $contentType = 'text/html; charset=utf-8'
            }
            elseif ($route -eq '/api/data' -and $method -eq 'GET') {
                if (Test-Path -LiteralPath $dataPath) {
                    $json = [System.IO.File]::ReadAllText($dataPath, [System.Text.Encoding]::UTF8)
                } else {
                    $json = 'null'
                }
                $bytes = [System.Text.Encoding]::UTF8.GetBytes($json)
                $contentType = 'application/json; charset=utf-8'
            }
            elseif ($route -eq '/api/data' -and $method -eq 'POST') {
                $json = [System.Text.Encoding]::UTF8.GetString($bodyBytes)
                $payload = ConvertFrom-Json -InputObject $json
                if ($null -eq $payload -or $payload.PSObject.Properties.Match('weeks').Count -eq 0 -or $payload.PSObject.Properties.Match('subjects').Count -eq 0) {
                    throw 'Saved data format is invalid.'
                }
                $temporaryPath = "$dataPath.tmp"
                [System.IO.File]::WriteAllText($temporaryPath, $json, [System.Text.UTF8Encoding]::new($false))
                Move-Item -LiteralPath $temporaryPath -Destination $dataPath -Force
                $bytes = [System.Text.Encoding]::UTF8.GetBytes('{"saved":true}')
                $contentType = 'application/json; charset=utf-8'
            }
            else {
                $bytes = [System.Text.Encoding]::UTF8.GetBytes('Not found')
                $contentType = 'text/plain; charset=utf-8'
                $status = 404
                $reason = 'Not Found'
            }
        }
        catch {
            $status = 500
            $reason = 'Internal Server Error'
            $contentType = 'text/plain; charset=utf-8'
            $bytes = [System.Text.Encoding]::UTF8.GetBytes($_.Exception.Message)
        }
        finally {
            if ($null -ne $stream -and $null -ne $bytes) {
                $responseHeaders = "HTTP/1.1 $status $reason`r`nContent-Type: $contentType`r`nContent-Length: $($bytes.Length)`r`nCache-Control: no-store`r`nConnection: close`r`n`r`n"
                $headerBytes = [System.Text.Encoding]::ASCII.GetBytes($responseHeaders)
                $stream.Write($headerBytes, 0, $headerBytes.Length)
                $stream.Write($bytes, 0, $bytes.Length)
                $stream.Flush()
            }
            if ($null -ne $stream) { $stream.Dispose() }
            if ($null -ne $client) { $client.Dispose() }
            $bytes = $null
        }
    }
}
finally {
    $listener.Stop()
}
