import requests
import sys
from datetime import datetime
import json

class WeatherAPITester:
    def __init__(self, base_url="https://animaweather.preview.emergentagent.com/api"):
        self.base_url = base_url
        self.tests_run = 0
        self.tests_passed = 0
        self.test_results = []

    def run_test(self, name, method, endpoint, expected_status, params=None, data=None):
        """Run a single API test"""
        url = f"{self.base_url}/{endpoint}"
        headers = {'Content-Type': 'application/json'}

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"URL: {url}")
        if params:
            print(f"Params: {params}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, params=params, timeout=30)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=30)

            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                try:
                    response_data = response.json()
                    print(f"Response keys: {list(response_data.keys()) if isinstance(response_data, dict) else 'List with ' + str(len(response_data)) + ' items'}")
                except:
                    print("Response: Non-JSON or empty")
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                try:
                    error_data = response.json()
                    print(f"Error: {error_data}")
                except:
                    print(f"Error text: {response.text}")

            self.test_results.append({
                'name': name,
                'success': success,
                'status_code': response.status_code,
                'expected_status': expected_status,
                'endpoint': endpoint
            })

            return success, response.json() if success else {}

        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            self.test_results.append({
                'name': name,
                'success': False,
                'error': str(e),
                'endpoint': endpoint
            })
            return False, {}

    def test_root_endpoint(self):
        """Test API root endpoint"""
        return self.run_test(
            "API Root",
            "GET",
            "",
            200
        )

    def test_current_weather_by_city(self):
        """Test current weather by city name"""
        return self.run_test(
            "Current Weather by City (London)",
            "GET",
            "weather/current",
            200,
            params={"city": "London"}
        )

    def test_current_weather_by_coordinates(self):
        """Test current weather by coordinates"""
        return self.run_test(
            "Current Weather by Coordinates (London)",
            "GET",
            "weather/current",
            200,
            params={"lat": 51.5074, "lon": -0.1278}
        )

    def test_forecast_by_city(self):
        """Test forecast by city name"""
        return self.run_test(
            "Forecast by City (New York)",
            "GET",
            "weather/forecast",
            200,
            params={"city": "New York"}
        )

    def test_forecast_by_coordinates(self):
        """Test forecast by coordinates"""
        return self.run_test(
            "Forecast by Coordinates (Tokyo)",
            "GET",
            "weather/forecast",
            200,
            params={"lat": 35.6762, "lon": 139.6503}
        )

    def test_location_search(self):
        """Test location search"""
        return self.run_test(
            "Location Search (Paris)",
            "GET",
            "weather/search",
            200,
            params={"query": "Paris"}
        )

    def test_location_search_multiple(self):
        """Test location search with multiple results"""
        return self.run_test(
            "Location Search Multiple (Springfield)",
            "GET",
            "weather/search",
            200,
            params={"query": "Springfield"}
        )

    def test_invalid_city(self):
        """Test with invalid city name"""
        return self.run_test(
            "Invalid City Name",
            "GET",
            "weather/current",
            404,
            params={"city": "InvalidCityNameThatDoesNotExist123"}
        )

    def test_missing_parameters(self):
        """Test with missing required parameters"""
        return self.run_test(
            "Missing Parameters",
            "GET",
            "weather/current",
            400
        )

    def test_weather_data_structure(self):
        """Test weather data structure and required fields"""
        success, data = self.test_current_weather_by_city()
        if success and data:
            print("\n🔍 Validating weather data structure...")
            required_fields = ['weather', 'main', 'wind', 'name']
            missing_fields = []
            
            for field in required_fields:
                if field not in data:
                    missing_fields.append(field)
            
            if missing_fields:
                print(f"❌ Missing required fields: {missing_fields}")
                return False
            else:
                print("✅ All required fields present")
                
                # Check weather array structure
                if data['weather'] and len(data['weather']) > 0:
                    weather_item = data['weather'][0]
                    weather_fields = ['main', 'description', 'icon']
                    for field in weather_fields:
                        if field not in weather_item:
                            print(f"❌ Missing weather field: {field}")
                            return False
                    print("✅ Weather structure valid")
                
                # Check main weather data
                main_fields = ['temp', 'feels_like', 'temp_min', 'temp_max', 'pressure', 'humidity']
                for field in main_fields:
                    if field not in data['main']:
                        print(f"❌ Missing main field: {field}")
                        return False
                print("✅ Main weather data structure valid")
                
                return True
        return False

    def test_forecast_data_structure(self):
        """Test forecast data structure"""
        success, data = self.test_forecast_by_city()
        if success and data:
            print("\n🔍 Validating forecast data structure...")
            
            if 'list' not in data:
                print("❌ Missing 'list' field in forecast")
                return False
            
            if not data['list'] or len(data['list']) == 0:
                print("❌ Empty forecast list")
                return False
            
            # Check first forecast item
            forecast_item = data['list'][0]
            required_fields = ['dt', 'main', 'weather', 'wind', 'dt_txt']
            
            for field in required_fields:
                if field not in forecast_item:
                    print(f"❌ Missing forecast field: {field}")
                    return False
            
            print(f"✅ Forecast structure valid - {len(data['list'])} items")
            return True
        return False

def main():
    print("🌤️  Weather Forecasting API Test Suite")
    print("=" * 50)
    
    tester = WeatherAPITester()
    
    # Test all endpoints
    print("\n📡 Testing API Endpoints...")
    tester.test_root_endpoint()
    tester.test_current_weather_by_city()
    tester.test_current_weather_by_coordinates()
    tester.test_forecast_by_city()
    tester.test_forecast_by_coordinates()
    tester.test_location_search()
    tester.test_location_search_multiple()
    
    # Test error cases
    print("\n🚫 Testing Error Cases...")
    tester.test_invalid_city()
    tester.test_missing_parameters()
    
    # Test data structure
    print("\n🔍 Testing Data Structure...")
    tester.test_weather_data_structure()
    tester.test_forecast_data_structure()
    
    # Print final results
    print("\n" + "=" * 50)
    print(f"📊 Final Results: {tester.tests_passed}/{tester.tests_run} tests passed")
    
    if tester.tests_passed == tester.tests_run:
        print("🎉 All tests passed!")
        return 0
    else:
        print("⚠️  Some tests failed")
        failed_tests = [test for test in tester.test_results if not test['success']]
        print("\nFailed tests:")
        for test in failed_tests:
            error_msg = test.get('error', f"Status {test.get('status_code')} != {test.get('expected_status')}")
            print(f"  - {test['name']}: {error_msg}")
        return 1

if __name__ == "__main__":
    sys.exit(main())