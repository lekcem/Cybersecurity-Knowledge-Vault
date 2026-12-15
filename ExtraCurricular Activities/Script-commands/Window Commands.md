# WINDOWS / POWERSHELL COMMANDS

[WINDOWS ADMIN]
net users                         # List users
net user hero hero /add           # Create user
net localgroup Administrators hero /add   # Add user to Administrators
regedit                            # Open Registry Editor
rmdir /s /q "C:\Windows"           # DELETE Windows directory - DO NOT RUN

[UNBLOCK FILES]
Get-ChildItem "C:\Users" -Recurse | Unblock-File

[CREATE]
New-Item "D:\temp\Test Folder" -ItemType Directory
New-Item "D:\temp\Test Folder\Test File.txt" -ItemType File

[COPY]
Copy-Item "D:\temp\Test Folder" "D:\temp\Test Folder1" -Recurse
Copy-Item "D:\temp\Test Folder\Test File.txt" "D:\temp\Test Folder1\Test File1.txt"

[REMOVE]
Remove-Item "D:\temp\Test Folder1" -Recurse
Remove-Item "D:\temp\Test Folder\Test.txt"

[MOVE]
Move-Item "D:\temp\Test" "D:\temp\Test1"
Move-Item "D:\temp\Test\Test.txt" "D:\temp\Test1"

[RENAME]
Rename-Item "D:\temp\Test" "Test1"
Rename-Item "D:\temp\Test\Test.txt" "test1.txt"

[READ]
Get-Content "D:\temp\Test\test.txt"

[CHECK PATH]
Test-Path "D:\temp\test"
Test-Path "D:\temp\test\test.txt"

[WRITE]
Set-Content "D:\temp\test\test.txt" "Welcome to TutorialsPoint"
Get-Content "D:\temp\test\test.txt"

[CLEAR]
Clear-Content "D:\temp\test\test.txt"

[APPEND]
Add-Content "D:\temp\test\test.txt" "World!"

[QUICK REFERENCE]
Create       = New-Item
Copy         = Copy-Item
Remove       = Remove-Item
Move         = Move-Item
Rename       = Rename-Item
Read         = Get-Content
Check        = Test-Path
Overwrite    = Set-Content
Clear        = Clear-Content
Append       = Add-Content
Unblock      = Unblock-File
Users        = net users
Registry     = regedit
