@echo off
echo ========================================
echo   Car Price Predictor - Full Setup
echo ========================================

echo.
echo [1/2] Installing Python backend dependencies...
cd CarPriceProject
pip install -r requirements.txt
cd ..

echo.
echo [2/2] Installing React frontend dependencies...
cd car-price-frontend
npm install
cd ..

echo.
echo ========================================
echo   Setup complete!
echo.
echo   To run the project:
echo   - Backend:  cd CarPriceProject  ^&^&  python manage.py runserver
echo   - Frontend: cd car-price-frontend  ^&^&  npm start
echo ========================================
pause
