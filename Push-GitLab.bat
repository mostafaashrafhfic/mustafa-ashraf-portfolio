@echo off
chcp 65001 >nul
title رفع المشروع إلى GitLab - Mustafa Ashraf Portfolio

echo =======================================================
echo   🚀 جاري رفع المشروع إلى مستودع GitLab
echo   Repository: https://gitlab.com/mostafaashrafhfic/portfolio.git
echo =======================================================
echo.

cd /d "%~dp0"

echo [1/3] التحقق من المسار وإعدادات الـ Remote...
git remote set-url origin https://gitlab.com/mostafaashrafhfic/portfolio.git

echo [2/3] جاري رفع الفرع main إلى GitLab...
echo * ملاحظة: إذا ظهرت لك نافذة تسجيل الدخول لـ GitLab، قم بالموافقة (Authorize) أو إدخال الـ Personal Access Token.
echo.

git push -uf origin main

if %ERRORLEVEL% EQU 0 (
    echo.
    echo =======================================================
    echo   ✅ تم رفع المشروع بنجاح تام إلى GitLab!
    echo   🔗 الرابط: https://gitlab.com/mostafaashrafhfic/portfolio
    echo =======================================================
) else (
    echo.
    echo =======================================================
    echo   ❌ حدث خطأ أثناء الرفع أو لم يتم تسجيل الدخول.
    echo   إذا طلب منك GitLab رمز المرور، استخدم Personal Access Token (PAT).
    echo =======================================================
)

echo.
pause
