Set WshShell = CreateObject("WScript.Shell")
strPath = WshShell.CurrentDirectory

' Kiểm tra nếu port 3000 chưa có tiến trình lắng nghe thì khởi động server ngầm (ẩn hoàn toàn cửa sổ đen)
Set objExec = WshShell.Exec("cmd /c netstat -ano | findstr :3000 | findstr LISTENING")
strOutput = objExec.StdOut.ReadAll()

If InStr(strOutput, "LISTENING") = 0 Then
    WshShell.Run "cmd /c node app/build-data.js && node app/server.js", 0, False
    ' Đợi tối đa 5 giây (20 lần x 250ms) cho đến khi port 3000 thực sự LISTENING
    Dim retries
    retries = 0
    Do While retries < 20
        WScript.Sleep 250
        Set objCheck = WshShell.Exec("cmd /c netstat -ano | findstr :3000 | findstr LISTENING")
        If InStr(objCheck.StdOut.ReadAll(), "LISTENING") > 0 Then
            Exit Do
        End If
        retries = retries + 1
    Loop
End If

' Mở trình duyệt vào ứng dụng
WshShell.Run "http://localhost:3000/", 1, False
