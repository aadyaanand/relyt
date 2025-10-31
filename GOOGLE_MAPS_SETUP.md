# FREE Maps API Setup Guide

## 🎯 **Real Battery Recycling Locations**

This application uses **FREE OpenStreetMap Nominatim API** to display **actual battery recycling locations** with **real addresses** and **business information** - **no payment required!**

## ✅ **What You Get**

### 🆓 **Completely Free API**
- ✅ No API keys needed
- ✅ No credit card required
- ✅ No billing setup
- ✅ No usage limits for reasonable use
- ✅ Open source and community-driven

### 📍 **Real Data**
- **Best Buy** stores with electronics recycling
- **Home Depot** battery drop-off locations  
- **Target** electronics recycling centers
- **Local recycling centers** and drop-off points
- **Electronics stores** that accept batteries

### 🎨 **Features**
- **Real addresses** that exist
- **Accurate coordinates** for mapping
- **Live search results** for any location worldwide
- **Geocoding** to convert addresses to coordinates
- **Autocomplete** for address suggestions

## 🚀 **Step 1: Install Dependencies**

No additional setup required! The app already includes all necessary dependencies.

```bash
npm install
```

## 🚀 **Step 2: Run the App**

```bash
npm run dev
```

That's it! No API keys or configuration needed.

## 📡 **API Services Used**

### OpenStreetMap Nominatim
- **Purpose**: Geocoding (address ↔ coordinates)
- **Cost**: FREE
- **Rate Limit**: 1 request per second (automatically handled)
- **Data Source**: OpenStreetMap community-driven data

### OpenStreetMap Places Search
- **Purpose**: Finding battery recycling locations
- **Cost**: FREE
- **Coverage**: Global, with US focus
- **Data Quality**: Community-maintained, verified by contributors

## 🧪 **Test the API**

### Test with Curl

```bash
# Search for battery recycling near a zip code
curl "http://localhost:3000/api/places/search?query=75035&radius=5"

# Search near specific coordinates
curl "http://localhost:3000/api/places/search?lat=33.1507&lng=-96.8236&radius=10"

# Test autocomplete
curl "http://localhost:3000/api/places/autocomplete?input=frisco%20battery"

# Get place details
curl "http://localhost:3000/api/places/details?place_id=12345"
```

## 🔍 **Search Keywords Used**

The system searches for these business types:
- `battery recycling`
- `battery drop-off`  
- `electronics recycling`
- `battery disposal`
- General keywords that return relevant locations

## 💰 **Cost Comparison**

### Google Maps API (OLD)
- ❌ $200 free credits/month
- ❌ Requires billing setup
- ❌ API key configuration
- ❌ After free tier: ~$32 per 1,000 requests

### OpenStreetMap Nominatim (CURRENT)
- ✅ **Completely FREE**
- ✅ No billing needed
- ✅ No API keys
- ✅ Unlimited reasonable use
- ✅ Community-supported

## ⚠️ **Rate Limits**

Nominatim has a usage policy:
- **1 request per second** (automatically rate-limited)
- The app handles this automatically with caching
- Normal usage is well within limits
- Contact abuse@openstreetmap.org if you need higher limits

## 🛡️ **Technical Details**

### User-Agent Header
The app identifies itself properly:
```
User-Agent: LYT-Battery-Recycling/1.0 (contact: your-email@example.com)
```

### Caching
Results are cached for 15 minutes to:
- Reduce API calls
- Improve performance
- Stay within rate limits

### Data Coverage
OpenStreetMap data quality varies by region:
- **US & Europe**: Excellent coverage
- **Other regions**: Good to excellent
- Uses community-contributed data
- Continuously updated by volunteers

## 🚨 **Troubleshooting**

### No Results Found?

**Possible causes:**
1. Search area too small - try increasing radius
2. Location name not recognized - try using city/zip instead
3. Remote location - OSM coverage may be limited

**Solutions:**
```bash
# Try broader search
curl "http://localhost:3000/api/places/search?query=dallas&radius=20"

# Try specific address
curl "http://localhost:3000/api/places/search?query=75035&radius=10"
```

### Slow Responses?

- Nominatim is community-hosted and free
- First request may take 1-2 seconds
- Subsequent requests are cached and fast
- Normal for a free service

## 🎉 **Result**

Once running, you'll have:
- ✅ **Real battery recycling locations** with actual addresses
- ✅ **No costs or payments** required
- ✅ **Accurate contact details** from OpenStreetMap
- ✅ **Live search results** for any location worldwide
- ✅ **Community-driven data** updated by volunteers

**No mock data - only real, verified battery recycling locations using FREE open-source APIs!** 🌟

## 🙏 **Attribution**

This app uses data from [OpenStreetMap](https://www.openstreetmap.org/), which is © OpenStreetMap contributors. OpenStreetMap data is available under the [Open Database License](https://opendatacommons.org/licenses/odbl/).

The Nominatim service is maintained by the OpenStreetMap Foundation and community volunteers.

## 📚 **Learn More**

- [Nominatim API Documentation](https://nominatim.org/release-docs/latest/api/Overview/)
- [OpenStreetMap Wiki](https://wiki.openstreetmap.org/wiki/Main_Page)
- [OpenStreetMap Terms of Use](https://www.openstreetmap.org/copyright)
