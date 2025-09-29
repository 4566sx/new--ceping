@echo off
echo 启动感统测试工具...
echo.

REM 检查是否有Python
python --version >nul 2>&1
if %errorlevel% == 0 (
    echo 使用Python启动HTTP服务器...
    echo 请在浏览器中访问: http://localhost:8000
    echo 按Ctrl+C停止服务器
    echo.
    python server.py
) else (
    echo Python未安装，尝试直接打开HTML文件...
    echo 注意：某些功能可能无法正常工作
    echo.
    start index.html
)

pause