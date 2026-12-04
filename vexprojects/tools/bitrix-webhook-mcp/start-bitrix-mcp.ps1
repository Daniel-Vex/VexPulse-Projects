$ErrorActionPreference = 'Stop'

$credentialTarget = 'Bitrix-webhook-mcp'
$expectedUsername = 'BitrixMCP'
$credentialBuffer = [IntPtr]::Zero
$webhookUrl = $null

try {
    Add-Type -TypeDefinition @'
using System;
using System.Runtime.InteropServices;

[StructLayout(LayoutKind.Sequential, CharSet = CharSet.Unicode)]
public struct VexCredential
{
    public uint Flags;
    public uint Type;
    public IntPtr TargetName;
    public IntPtr Comment;
    public long LastWritten;
    public uint CredentialBlobSize;
    public IntPtr CredentialBlob;
    public uint Persist;
    public uint AttributeCount;
    public IntPtr Attributes;
    public IntPtr TargetAlias;
    public IntPtr UserName;
}

public static class VexCredentialManager
{
    [DllImport("Advapi32.dll", EntryPoint = "CredReadW", CharSet = CharSet.Unicode, SetLastError = true)]
    [return: MarshalAs(UnmanagedType.Bool)]
    public static extern bool CredRead(string target, uint type, uint reservedFlag, out IntPtr credential);

    [DllImport("Advapi32.dll", EntryPoint = "CredFree", SetLastError = false)]
    public static extern void CredFree(IntPtr buffer);
}
'@

    if (-not [VexCredentialManager]::CredRead($credentialTarget, 1, 0, [ref]$credentialBuffer)) {
        throw 'Credential not found.'
    }

    $credential = [System.Runtime.InteropServices.Marshal]::PtrToStructure(
        $credentialBuffer,
        [type][VexCredential]
    )

    $username = [System.Runtime.InteropServices.Marshal]::PtrToStringUni($credential.UserName)
    if ($username -ne $expectedUsername -or $credential.CredentialBlobSize -lt 2) {
        throw 'Credential entry is invalid.'
    }

    $webhookUrl = [System.Runtime.InteropServices.Marshal]::PtrToStringUni(
        $credential.CredentialBlob,
        [int]($credential.CredentialBlobSize / 2)
    ).TrimEnd([char]0)

    $parsedWebhook = [Uri]$webhookUrl
    if (
        $parsedWebhook.Scheme -ne 'https' -or
        $parsedWebhook.Host -ne 'vexnet.bitrix24.com.br' -or
        $parsedWebhook.UserInfo -or
        $parsedWebhook.Query -or
        $parsedWebhook.Fragment -or
        $parsedWebhook.AbsolutePath -notmatch '^/rest/(?:api/)?\d+/[^/]+/?$'
    ) {
        throw 'Webhook address is invalid.'
    }

    $env:BITRIX_WEBHOOK_URL = $webhookUrl
    $serverPath = Join-Path $PSScriptRoot 'server.mjs'
    $nodePath = (Get-Command node.exe -ErrorAction Stop).Source

    & $nodePath $serverPath
    $nodeExitCode = $LASTEXITCODE
} catch {
    [Console]::Error.WriteLine('Bitrix MCP could not read the saved credential or start Node.js.')
    $nodeExitCode = 1
} finally {
    Remove-Item Env:BITRIX_WEBHOOK_URL -ErrorAction SilentlyContinue
    $webhookUrl = $null
    if ($credentialBuffer -ne [IntPtr]::Zero) {
        [VexCredentialManager]::CredFree($credentialBuffer)
    }
}

exit $nodeExitCode
