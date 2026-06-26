# PowerShell Static Web Server for EduKit (Robust version)
$port = 3000
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$port/")
$listener.Prefixes.Add("http://127.0.0.1:$port/")

# Find local WiFi/Ethernet IP to allow access on other devices (tablets/phones)
$ip = (Get-NetIPAddress -AddressFamily IPv4 | Where-Object { 
    $_.IPAddress -notlike "127.*" -and 
    $_.IPAddress -notlike "169.254.*" -and 
    $_.InterfaceAlias -notlike "*Loopback*"
} | Select-Object -First 1).IPAddress

if ($ip) {
    try {
        $listener.Prefixes.Add("http://$($ip):$port/")
        $networkUrl = "http://$($ip):$port/"
    } catch {
        $networkUrl = "Not configured (Requires admin privileges for local IP binding)"
    }
}

try {
    $listener.Start()
} catch {
    Write-Error "Failed to start listener. Port $port may already be in use."
    exit
}

Write-Output "--------------------------------------------------"
Write-Output "EduKit Web Server Started Successfully!"
Write-Output "Local URL:   http://localhost:$port/"
Write-Output "Network URL: $networkUrl"
Write-Output "--------------------------------------------------"
Write-Output "Press Ctrl+C in this terminal window to stop."

$folder = Get-Item $PSScriptRoot
while ($listener.IsListening) {
    $context = $null
    try {
        $context = $listener.GetContext()
        $request = $context.Request
        $response = $context.Response

        # Clean the leading slash to avoid Join-Path absolute-path errors
        $urlPath = $request.Url.LocalPath
        if ($urlPath -eq "/" -or $urlPath -eq "") {
            $urlPath = "index.html"
        } else {
            $urlPath = $urlPath.TrimStart('/')
        }
        
        # Decode spaces using standard System.Uri (built-in .NET core)
        $urlPath = [System.Uri]::UnescapeDataString($urlPath)
        
        $filePath = Join-Path $folder.FullName $urlPath
        
        if (Test-Path $filePath -PathType Leaf) {
            $bytes = [System.IO.File]::ReadAllBytes($filePath)
            
            # Match Content-Type header
            $ext = [System.IO.Path]::GetExtension($filePath).ToLower()
            switch ($ext) {
                ".html" { $response.ContentType = "text/html; charset=utf-8" }
                ".css"  { $response.ContentType = "text/css" }
                ".js"   { $response.ContentType = "application/javascript" }
                default { $response.ContentType = "application/octet-stream" }
            }
            
            $response.ContentLength64 = $bytes.Length
            $response.OutputStream.Write($bytes, 0, $bytes.Length)
        } else {
            $response.StatusCode = 404
            $errBytes = [System.Text.Encoding]::UTF8.GetBytes("File Not Found: $urlPath")
            $response.OutputStream.Write($errBytes, 0, $errBytes.Length)
        }
    } catch {
        Write-Output "Error serving request: $_"
    } finally {
        # CRITICAL: Always close the response connection so the browser doesn't hang!
        if ($context -and $context.Response) {
            try {
                $context.Response.Close()
            } catch {
                # Catch failures to close socket
            }
        }
    }
}
