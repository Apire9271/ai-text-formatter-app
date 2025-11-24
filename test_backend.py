"""
Script de prueba para verificar que el backend funciona correctamente.
Este script verifica la estructura y hace pruebas básicas sin necesidad de API key.
"""

import sys
import os

# Agregar el directorio backend al path
sys.path.insert(0, os.path.join(os.path.dirname(__file__), 'backend'))

def test_imports():
    """Prueba que todos los módulos se pueden importar correctamente"""
    print("🔍 Probando imports...")
    try:
        from app.schemas import FormatRequest, FormatResponse
        print("✅ schemas.py - OK")
        
        from app.core.config import Settings
        print("✅ config.py - OK")
        
        from app.core.ai_client import format_text
        print("✅ ai_client.py - OK")
        
        from app.services.formatter_service import format_text_service
        print("✅ formatter_service.py - OK")
        
        from app.main import app
        print("✅ main.py - OK")
        
        return True
    except Exception as e:
        print(f"❌ Error en imports: {e}")
        return False

def test_schemas():
    """Prueba que los schemas funcionan correctamente"""
    print("\n🔍 Probando schemas...")
    try:
        from app.schemas import FormatRequest, FormatResponse
        
        # Probar FormatRequest
        request = FormatRequest(text="Test", style="Profesional")
        assert request.text == "Test"
        assert request.style == "Profesional"
        print("✅ FormatRequest - OK")
        
        # Probar FormatResponse
        response = FormatResponse(
            original_text="Test",
            formatted_text="Test formateado",
            style="Profesional"
        )
        assert response.original_text == "Test"
        assert response.formatted_text == "Test formateado"
        print("✅ FormatResponse - OK")
        
        return True
    except Exception as e:
        print(f"❌ Error en schemas: {e}")
        return False

def test_validation():
    """Prueba la validación de los schemas"""
    print("\n🔍 Probando validación...")
    try:
        from app.schemas import FormatRequest
        from pydantic import ValidationError
        
        # Probar con texto vacío (debería fallar)
        try:
            request = FormatRequest(text="", style="Test")
            print("❌ Validación falló - debería rechazar texto vacío")
            return False
        except ValidationError:
            print("✅ Validación de texto vacío - OK")
        
        # Probar con texto válido
        request = FormatRequest(text="Texto válido", style="Test")
        print("✅ Validación de texto válido - OK")
        
        return True
    except Exception as e:
        print(f"❌ Error en validación: {e}")
        return False

def test_fastapi_app():
    """Prueba que la app FastAPI se crea correctamente"""
    print("\n🔍 Probando aplicación FastAPI...")
    try:
        from app.main import app
        
        assert app is not None
        assert app.title == "AI Text Formatter API"
        print("✅ Aplicación FastAPI creada - OK")
        
        # Verificar que tiene los endpoints
        routes = [route.path for route in app.routes]
        assert "/" in routes
        assert "/format" in routes
        print("✅ Endpoints configurados - OK")
        
        return True
    except Exception as e:
        print(f"❌ Error en aplicación FastAPI: {e}")
        return False

def test_file_structure():
    """Verifica que la estructura de archivos es correcta"""
    print("\n🔍 Verificando estructura de archivos...")
    
    required_files = [
        "backend/app/main.py",
        "backend/app/schemas.py",
        "backend/app/core/config.py",
        "backend/app/core/ai_client.py",
        "backend/app/services/formatter_service.py",
        "backend/requirements.txt",
    ]
    
    all_exist = True
    for file_path in required_files:
        if os.path.exists(file_path):
            print(f"✅ {file_path} - existe")
        else:
            print(f"❌ {file_path} - NO existe")
            all_exist = False
    
    return all_exist

def main():
    """Ejecuta todas las pruebas"""
    print("=" * 60)
    print("🧪 PRUEBAS DEL BACKEND - AI Text Formatter")
    print("=" * 60)
    
    results = []
    
    # Prueba 1: Estructura de archivos
    results.append(("Estructura de archivos", test_file_structure()))
    
    # Prueba 2: Imports
    results.append(("Imports", test_imports()))
    
    # Prueba 3: Schemas
    results.append(("Schemas", test_schemas()))
    
    # Prueba 4: Validación
    results.append(("Validación", test_validation()))
    
    # Prueba 5: FastAPI App
    results.append(("Aplicación FastAPI", test_fastapi_app()))
    
    # Resumen
    print("\n" + "=" * 60)
    print("📊 RESUMEN DE PRUEBAS")
    print("=" * 60)
    
    passed = sum(1 for _, result in results if result)
    total = len(results)
    
    for name, result in results:
        status = "✅ PASS" if result else "❌ FAIL"
        print(f"{status} - {name}")
    
    print(f"\nTotal: {passed}/{total} pruebas pasadas")
    
    if passed == total:
        print("\n🎉 ¡Todas las pruebas pasaron! El backend está listo.")
        print("\n⚠️  NOTA: Para probar con OpenAI, necesitas:")
        print("   1. Crear backend/.env con tu OPENAI_API_KEY")
        print("   2. Ejecutar: uvicorn app.main:app --reload --port 8000")
        return 0
    else:
        print("\n⚠️  Algunas pruebas fallaron. Revisa los errores arriba.")
        return 1

if __name__ == "__main__":
    sys.exit(main())

