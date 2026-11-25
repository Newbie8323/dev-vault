Set WshShell = CreateObject("WScript.Shell")
strPath = WshShell.CurrentDirectory

' Kiểm tra nếu port 3000 chưa có tiến trình lắng nghe thì khởi động server ngầm (ẩn hoàn toàn cửa sổ đen)
Set objExec = WshShell.Exec("cmd /c netstat -ano | findstr :3000 | findstr LISTENING")
strOutput = objExec.StdOut.ReadAll()

If InStr(strOutput, "LISTENING") = 0 Then
    WshShell.Run "cmd /c node build-data.js && node server.js", 0, False
    WScript.Sleep 1200
End If

' Mở trình duyệt vào ứng dụng
WshShell.Run "http://localhost:3000/", 1, False
