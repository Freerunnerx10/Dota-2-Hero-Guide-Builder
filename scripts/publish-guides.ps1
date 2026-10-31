# Publishes your Dota 2 guides one after another by clicking through Dota's Guides page, as you would by hand.
#
# How it works, for each guide:
#   1. clicks PUBLISH,
#   2. waits for the screen to dim (the "Publishing ..." dialog is up) and then to brighten again (upload done),
#   3. finds the highlighted guide in the list on the left and clicks the one below it (scrolling the list when needed).
# It stops at the end of the list, after -Count guides, or when you move the mouse to the TOP-LEFT corner of the
# screen (the emergency stop).
#
# Before you start:
#   - Dota 2 running in "Borderless Window" or "Windowed" mode (exclusive fullscreen can block screen reading).
#   - Dota 2 -> Heroes -> Guides -> "My Guides", and click the first guide you want to publish.
#   - Don't touch the mouse or keyboard while it runs.
# It finds the Dota 2 window itself and works out where PUBLISH and the guide list are from the window size
# (Dota's menus scale with the window; positions measured from a 16:9 screenshot of the Guides page, 31/10/2026).
#
# Usage (from the tool's folder):  .\Publish-Guides.bat            publish from the selected guide to the end
#                                   .\Publish-Guides.bat -Count 3   publish 3 guides only
#                                   .\Publish-Guides.bat -DryRun    walk the list without clicking PUBLISH

param(
  [int]$Count = 0,              # 0 = until the end of the list
  [switch]$DryRun,
  [int]$AppearSeconds = 15,     # how long to wait for the Publishing dialog to appear
  [int]$UploadSeconds = 180     # longest single upload before giving up
)

$ErrorActionPreference = "Stop"

Add-Type -AssemblyName System.Drawing
Add-Type @"
using System;
using System.Runtime.InteropServices;
public static class Mouse {
  [DllImport("user32.dll")] public static extern bool SetProcessDPIAware();
  [DllImport("user32.dll")] public static extern bool SetCursorPos(int x, int y);
  [DllImport("user32.dll")] public static extern bool GetCursorPos(out POINT p);
  [DllImport("user32.dll")] static extern void mouse_event(uint f, int dx, int dy, int data, UIntPtr extra);
  [DllImport("user32.dll")] public static extern bool GetClientRect(IntPtr h, out RECT r);
  [DllImport("user32.dll")] public static extern bool ClientToScreen(IntPtr h, ref POINT p);
  [DllImport("user32.dll")] public static extern bool SetForegroundWindow(IntPtr h);
  [DllImport("user32.dll")] public static extern bool ShowWindow(IntPtr h, int cmd);
  [DllImport("user32.dll")] static extern void keybd_event(byte vk, byte scan, uint flags, UIntPtr extra);
  [StructLayout(LayoutKind.Sequential)] public struct RECT { public int Left; public int Top; public int Right; public int Bottom; }
  // Windows only lets a program bring another window to the front just after a key press; a tap of Alt counts.
  public static void Focus(IntPtr h) {
    keybd_event(0x12, 0, 0, UIntPtr.Zero); keybd_event(0x12, 0, 2, UIntPtr.Zero);
    ShowWindow(h, 9); SetForegroundWindow(h);
  }
  [StructLayout(LayoutKind.Sequential)] public struct POINT { public int X; public int Y; }
  public static void Click(int x, int y) {
    SetCursorPos(x, y); System.Threading.Thread.Sleep(80);
    mouse_event(0x0002, 0, 0, 0, UIntPtr.Zero); System.Threading.Thread.Sleep(60);
    mouse_event(0x0004, 0, 0, 0, UIntPtr.Zero);
  }
  public static void Wheel(int x, int y, int notches) {   // negative = scroll down
    SetCursorPos(x, y); System.Threading.Thread.Sleep(80);
    mouse_event(0x0800, 0, 0, notches * 120, UIntPtr.Zero);
  }
}
"@
# Screen coordinates in real pixels, also with Windows display scaling above 100%.
[Mouse]::SetProcessDPIAware() | Out-Null

function Get-MousePos { $p = New-Object Mouse+POINT; [Mouse]::GetCursorPos([ref]$p) | Out-Null; return $p }

function Stop-IfCorner {
  $p = Get-MousePos
  if ($p.X -le 5 -and $p.Y -le 5) { Write-Host "`nStopped: mouse moved to the top-left corner." -ForegroundColor Yellow; exit 1 }
}

function Grab([int]$x, [int]$y, [int]$w, [int]$h) {
  $bmp = New-Object System.Drawing.Bitmap $w, $h
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.CopyFromScreen($x, $y, 0, 0, $bmp.Size)
  $g.Dispose()
  return $bmp
}

function Lum($c) { return 0.299 * $c.R + 0.587 * $c.G + 0.114 * $c.B }

# Average brightness of an area (used to see the screen dim while the Publishing dialog is up).
function Area-Brightness($r) {
  $bmp = Grab $r.X $r.Y $r.W $r.H
  $sum = 0; $n = 0
  for ($x = 0; $x -lt $r.W; $x += 6) { for ($y = 0; $y -lt $r.H; $y += 6) { $sum += Lum($bmp.GetPixel($x, $y)); $n++ } }
  $bmp.Dispose()
  return $sum / [Math]::Max(1, $n)
}

# The highlighted (selected) guide in the list: the band of rows whose background is lightest. Uses the median
# brightness of each pixel line, so the white text doesn't count. Returns its centre y in screen pixels, or $null.
function Find-Selected($cfg) {
  $r = $cfg.List
  $bmp = Grab $r.X $r.Y $r.W $r.H
  $lines = @()
  for ($y = 0; $y -lt $r.H; $y += 2) {
    $vals = @(); for ($x = 0; $x -lt $r.W; $x += 5) { $vals += Lum($bmp.GetPixel($x, $y)) }
    $sorted = $vals | Sort-Object
    $lines += [pscustomobject]@{ Y = $y; M = $sorted[[int]($sorted.Count / 2)] }
  }
  $bmp.Dispose()
  $base = ($lines.M | Sort-Object)[[int]($lines.Count / 2)]
  $best = $null; $run = $null
  foreach ($l in $lines) {
    if ($l.M -gt $base + 6) {
      if (-not $run) { $run = [pscustomobject]@{ Start = $l.Y; End = $l.Y } } else { $run.End = $l.Y }
    } elseif ($run) {
      if (-not $best -or ($run.End - $run.Start) -gt ($best.End - $best.Start)) { $best = $run }
      $run = $null
    }
  }
  if ($run -and (-not $best -or ($run.End - $run.Start) -gt ($best.End - $best.Start))) { $best = $run }
  # A real selection is most of a row tall.
  if (-not $best -or ($best.End - $best.Start) -lt $cfg.RowHeight * 0.5) { return $null }
  return $r.Y + [int](($best.Start + $best.End) / 2)
}

# Where PUBLISH and the guide list are, from the Dota 2 window's size. Dota lays its menus out for 16:9 and scales
# them with the window height; on wider screens the 16:9 area is centred. Fractions measured on the Guides page:
#   PUBLISH button centre       x 0.655, y 0.845
#   CREATE/EDIT/DELETE buttons  x 0.28 to 0.60, y 0.82 to 0.87 (brightness 52 -> 12 while "Publishing" is up)
#   first guide row centre      x 0.150, y 0.238 (rows 0.0669 apart)
#   list area                   x 0.090 to 0.210, y 0.205 to 0.778
function Get-Layout {
  $p = Get-Process dota2 -ErrorAction SilentlyContinue | Where-Object { $_.MainWindowHandle -ne [IntPtr]::Zero } | Select-Object -First 1
  if (-not $p) { Write-Host "Dota 2 isn't running (or has no window). Start it, open Guides > My Guides, then run this again." -ForegroundColor Red; exit 1 }
  $h = $p.MainWindowHandle
  $rc = New-Object Mouse+RECT; [Mouse]::GetClientRect($h, [ref]$rc) | Out-Null
  $tl = New-Object Mouse+POINT; [Mouse]::ClientToScreen($h, [ref]$tl) | Out-Null
  $w = $rc.Right - $rc.Left; $ht = $rc.Bottom - $rc.Top
  if ($w -lt 800 -or $ht -lt 450) { Write-Host "The Dota 2 window is minimised or very small ($w x $ht). Make it bigger and run again." -ForegroundColor Red; exit 1 }
  $cw = [Math]::Min($w, [int]($ht * 16 / 9))          # width of the 16:9 area
  $ox = $tl.X + [int](($w - $cw) / 2)                  # its left edge on screen
  $X = { param($f) $ox + [int]($f * $cw) }
  $Y = { param($f) $tl.Y + [int]($f * $ht) }
  $row = [int](0.0669 * $ht)
  return [pscustomobject]@{
    Window = $h
    Size = "$w x $ht"
    Publish = [pscustomobject]@{ X = (& $X 0.655); Y = (& $Y 0.845) }
    Buttons = [pscustomobject]@{ X = (& $X 0.28); Y = (& $Y 0.82); W = [int](0.32 * $cw); H = (& $Y 0.87) - (& $Y 0.82) }
    RowX = (& $X 0.150)
    RowHeight = $row
    List = [pscustomobject]@{ X = (& $X 0.090); Y = (& $Y 0.205); W = [int](0.120 * $cw); H = (& $Y 0.778) - (& $Y 0.205) }
  }
}

$cfg = Get-Layout
$listBottom = $cfg.List.Y + $cfg.List.H

Write-Host "Found Dota 2 ($($cfg.Size)). Publishing from the selected guide down the list." -ForegroundColor Green
Write-Host "Emergency stop: move the mouse to the TOP-LEFT corner of the screen." -ForegroundColor Green
if ($DryRun) { Write-Host "Dry run: PUBLISH won't be clicked." -ForegroundColor Yellow }
Write-Host "Starting in 3 seconds...`n"
Start-Sleep 3
[Mouse]::Focus($cfg.Window)
Start-Sleep -Milliseconds 800

$done = 0
while ($true) {
  Stop-IfCorner
  $sel = Find-Selected $cfg
  if (-not $sel) {
    Write-Host "No highlighted guide found in the list: clicking the first one." -ForegroundColor Yellow
    [Mouse]::Click($cfg.RowX, $cfg.List.Y + [int]($cfg.RowHeight / 2)); Start-Sleep -Milliseconds 800
    $sel = Find-Selected $cfg
    if (-not $sel) { Write-Host "Still can't see a highlighted guide. Check Dota is on Guides > My Guides and not in exclusive fullscreen." -ForegroundColor Red; exit 1 }
  }

  # 1-2. Publish the selected guide and wait for the upload.
  if (-not $DryRun) {
    $area = $cfg.Buttons                      # dims to about a quarter while the Publishing box is up
    $before = Area-Brightness $area
    [Mouse]::Click($cfg.Publish.X, $cfg.Publish.Y)
    $t = [Diagnostics.Stopwatch]::StartNew(); $dimmed = $false
    while ($t.Elapsed.TotalSeconds -lt $AppearSeconds) {
      Start-Sleep -Milliseconds 300; Stop-IfCorner
      if ((Area-Brightness $area) -lt $before * 0.5) { $dimmed = $true; break }
    }
    if (-not $dimmed) {
      Write-Host "The Publishing dialog didn't appear within $AppearSeconds s. Stopping so you can check Dota (a message may need answering)." -ForegroundColor Red
      exit 1
    }
    $t.Restart(); $back = $false
    while ($t.Elapsed.TotalSeconds -lt $UploadSeconds) {
      Start-Sleep -Milliseconds 500; Stop-IfCorner
      if ((Area-Brightness $area) -gt $before * 0.85) { $back = $true; break }
    }
    if (-not $back) {
      Write-Host "The upload didn't finish within $UploadSeconds s (or a message is waiting in Dota). Stopping." -ForegroundColor Red
      exit 1
    }
    $done++
    Write-Host ("{0,4}. published ({1:N0} s)" -f $done, $t.Elapsed.TotalSeconds)
    Start-Sleep -Milliseconds 1500
  } else {
    $done++
    Write-Host ("{0,4}. (dry run) would publish" -f $done)
  }
  if ($Count -gt 0 -and $done -ge $Count) { break }

  # 3. Select the next guide. If it's below the visible list, scroll down one notch at a time and find the
  #    highlighted guide again; if scrolling no longer moves it, that was the last guide.
  $sel = Find-Selected $cfg
  if (-not $sel) { Write-Host "Lost the highlighted guide. Stopping." -ForegroundColor Red; exit 1 }
  $limit = $listBottom - [int]($cfg.RowHeight / 3)
  $atEnd = $false
  for ($i = 0; ($sel + $cfg.RowHeight) -gt $limit -and $i -lt 6; $i++) {
    [Mouse]::Wheel($cfg.RowX, $cfg.List.Y + [int]($cfg.List.H / 2), -1); Start-Sleep -Milliseconds 700
    $moved = Find-Selected $cfg
    if (-not $moved) { Write-Host "The highlighted guide scrolled out of view. Stopping: run again to carry on from the guide you select." -ForegroundColor Red; exit 1 }
    if ([Math]::Abs($moved - $sel) -lt 4) { $atEnd = $true; break }
    $sel = $moved
  }
  if ($atEnd) { Write-Host "`nReached the end of the list." -ForegroundColor Green; break }
  $next = $sel + $cfg.RowHeight
  if ($next -gt $limit) { Write-Host "Couldn't bring the next guide into view. Stopping." -ForegroundColor Red; exit 1 }
  [Mouse]::Click($cfg.RowX, $next); Start-Sleep -Milliseconds 900
  $now = Find-Selected $cfg
  if (-not $now -or [Math]::Abs($now - $next) -gt $cfg.RowHeight / 2) {
    Write-Host "`nThe next guide didn't get selected: probably the end of the list." -ForegroundColor Green
    break
  }
}
Write-Host "`nDone: $done guide(s)." -ForegroundColor Green
