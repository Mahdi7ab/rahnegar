param([string]$Ffmpeg = 'ffmpeg')
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Speech
Push-Location (Split-Path $PSScriptRoot)
$tmp = Join-Path ([IO.Path]::GetTempPath()) ([guid]::NewGuid().ToString())
[IO.Directory]::CreateDirectory($tmp) | Out-Null
$voice = New-Object System.Speech.Synthesis.SpeechSynthesizer
try {
  $voice.SelectVoice('Microsoft Zira Desktop')
  $voice.Rate = -1
  $groups = node --input-type=module -e "import {cards} from './interview-bank.js'; import {englishCards} from './angular-english.js'; console.log(JSON.stringify(Object.groupBy([...cards,...englishCards], c=>c.topic)))" | ConvertFrom-Json
  $manifest = [ordered]@{}
  foreach ($group in $groups.PSObject.Properties) {
    $entries = @(); $paths = @(); $start = 0.0
    foreach ($card in $group.Value) {
      $name = "$($paths.Count).wav"
      $wav = Join-Path $tmp $name
      $prompt = New-Object System.Speech.Synthesis.PromptBuilder
      $prompt.AppendText("Question. $($card.qEn)")
      $prompt.AppendBreak([TimeSpan]::FromSeconds(3))
      $prompt.AppendText("Sample answer. $($card.aEn)")
      $prompt.AppendBreak([TimeSpan]::FromSeconds(1.5))
      $voice.SetOutputToWaveFile($wav)
      $voice.Speak($prompt)
      $voice.SetOutputToNull()
      $entries += @{ id = $card.id; start = [Math]::Round($start, 3) }
      # SAPI's default WAV format is 16-bit mono at 22050 Hz. Read the actual byte rate and data length.
      $bytes = [IO.File]::ReadAllBytes($wav)
      $offset = 12
      while ([Text.Encoding]::ASCII.GetString($bytes, $offset, 4) -ne 'data') {
        $size = [BitConverter]::ToInt32($bytes, $offset + 4)
        $offset += 8 + $size + ($size % 2)
      }
      $start += [BitConverter]::ToInt32($bytes, $offset + 4) / [BitConverter]::ToInt32($bytes, 28)
      $paths += "file '$($wav.Replace([char]92, [char]47))'"
    }
    $list = Join-Path $tmp 'concat.txt'
    [IO.File]::WriteAllLines($list, [string[]]$paths)
    & $Ffmpeg -hide_banner -loglevel error -y -f concat -safe 0 -i $list -codec:a libmp3lame -b:a 40k "audio/$($group.Name).mp3"
    if ($LASTEXITCODE) { throw 'Audio encoding failed' }
    $manifest[$group.Name] = $entries
  }
  [IO.File]::WriteAllText((Join-Path $PWD 'audio/chapters.json'), ($manifest | ConvertTo-Json -Depth 5 -Compress))
} finally {
  $voice.Dispose()
  Get-ChildItem -LiteralPath $tmp -File | Remove-Item; Remove-Item -LiteralPath $tmp
  Pop-Location
}

