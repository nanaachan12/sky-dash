import { 
  Sun, Moon, Cloud, CloudRain, Snowflake, CloudLightning, Loader2,
  Shirt, Umbrella, Eye, Coffee, Thermometer, GlassWater
} from 'lucide-react';

export const getWeatherInfo = (code, isDay = 1, temp = 25) => {
  if (code === undefined || code === null) return { label: 'Memuat...', icon: Loader2, color: 'text-gray-400', bg: 'from-gray-400 to-gray-600' };

  const isFreezing = temp <= 0;
  const isCold = temp > 0 && temp <= 15;

  // 0: Cerah
  if (code === 0) {
    if (!isDay) return { label: 'Cerah (Malam)', icon: Moon, color: 'text-yellow-100', bg: 'from-slate-800 to-indigo-900' };
    if (isFreezing) return { label: 'Cerah Membeku', icon: Sun, color: 'text-white', bg: 'from-cyan-500 to-blue-600' };
    if (isCold) return { label: 'Cerah Sejuk', icon: Sun, color: 'text-cyan-100', bg: 'from-blue-400 to-cyan-300' };
    return { label: 'Cerah', icon: Sun, color: 'text-yellow-500', bg: 'from-orange-400 to-yellow-500' };
  }

  // 1-3: Berawan
  if (code >= 1 && code <= 3) {
    if (!isDay) return { label: 'Berawan (Malam)', icon: Cloud, color: 'text-gray-400', bg: 'from-gray-800 to-slate-800' };
    if (isFreezing) return { label: 'Berawan Beku', icon: Cloud, color: 'text-white', bg: 'from-slate-500 to-cyan-700' };
    if (isCold) return { label: 'Berawan Dingin', icon: Cloud, color: 'text-slate-100', bg: 'from-slate-400 to-cyan-600' };
    return { label: 'Berawan', icon: Cloud, color: 'text-gray-100', bg: 'from-slate-400 to-gray-500' };
  }

  if ([45, 48].includes(code)) return { label: 'Berkabut', icon: Cloud, color: 'text-slate-300', bg: 'from-slate-500 to-gray-600' };
  if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) return { label: 'Hujan', icon: CloudRain, color: 'text-blue-200', bg: 'from-blue-600 to-indigo-700' };
  if ([71, 73, 75, 77, 85, 86].includes(code)) return { label: 'Salju', icon: Snowflake, color: 'text-white', bg: 'from-cyan-500 to-blue-600' };
  if ([95, 96, 99].includes(code)) return { label: 'Badai Petir', icon: CloudLightning, color: 'text-purple-200', bg: 'from-indigo-600 to-purple-800' };

  return { label: 'Cerah', icon: Sun, color: 'text-yellow-500', bg: 'from-orange-400 to-yellow-500' };
};

export const getRecommendations = (code, tempMax, currentTemp) => {
  const recommendations = [];
  const isRaining = [51, 53, 55, 61, 63, 65, 80, 81, 82, 95, 96, 99].includes(code);
  const isSnowing = [71, 73, 75, 77, 85, 86].includes(code);
  
  const temp = currentTemp ?? tempMax ?? 25; 

  let headline = "Cuaca bersahabat hari ini";
  
  // Prioritas 1: Presipitasi
  if (isSnowing) {
     recommendations.push({ icon: Snowflake, text: 'Jaket tebal & sarung tangan', type: 'important' });
     recommendations.push({ icon: Shirt, text: 'Sepatu boots anti-slip', type: 'info' });
     recommendations.push({ icon: Coffee, text: 'Minuman hangat (Teh/Kopi)', type: 'good' });
     recommendations.push({ icon: Thermometer, text: 'Gunakan penutup telinga', type: 'info' });
     headline = "Turun salju, jaga kehangatan!";
  } else if (isRaining) {
    recommendations.push({ icon: Umbrella, text: 'Bawa payung / jas hujan', type: 'important' });
    recommendations.push({ icon: Shirt, text: 'Gunakan sepatu tahan air', type: 'info' });
    recommendations.push({ icon: Cloud, text: 'Sedia sandal cadangan', type: 'good' });
    recommendations.push({ icon: Shirt, text: 'Hindari pakaian warna putih', type: 'info' });
    headline = "Sedia payung sebelum hujan!";
  }

  // Prioritas 2: Suhu
  if (temp <= 5) { 
    if (!isSnowing) {
        recommendations.push({ icon: Snowflake, text: 'Pakaian thermal / berlapis', type: 'important' });
        recommendations.push({ icon: Thermometer, text: 'Pakai topi kupluk & syal', type: 'important' });
    }
    recommendations.push({ icon: Shirt, text: 'Gunakan kaus kaki tebal', type: 'info' });
    recommendations.push({ icon: Eye, text: 'Gunakan pelembab kulit/bibir', type: 'good' });
    if (!isRaining && !isSnowing) headline = "Suhu membeku, waspada hipotermia";
  } else if (temp > 5 && temp <= 18) { 
    recommendations.push({ icon: Shirt, text: 'Jaket tebal / Hoodie', type: 'important' });
    recommendations.push({ icon: Shirt, text: 'Celana panjang bahan tebal', type: 'info' });
    recommendations.push({ icon: Coffee, text: 'Nikmati minuman hangat', type: 'good' });
    if (!isRaining) headline = "Udara dingin, pakai baju hangat";
  } else if (temp >= 30) { 
    recommendations.push({ icon: Shirt, text: 'Pakaian tipis & menyerap keringat', type: 'good' });
    recommendations.push({ icon: Sun, text: 'Wajib pakai Sunscreen', type: 'important' });
    recommendations.push({ icon: Eye, text: 'Kacamata hitam & Topi', type: 'info' });
    recommendations.push({ icon: GlassWater, text: 'Bawa botol air minum', type: 'important' });
    if (!isRaining) headline = "Cuaca terik, lindungi kulitmu";
  } else { 
    if (!isRaining && !isSnowing) {
        recommendations.push({ icon: Shirt, text: 'Kaos atau kemeja kasual', type: 'good' });
        recommendations.push({ icon: Shirt, text: 'Sepatu sneakers nyaman', type: 'info' });
        recommendations.push({ icon: Eye, text: 'Aksesoris ringan (Jam/Topi)', type: 'good' });
        headline = "Cuaca nyaman untuk beraktivitas";
    }
  }

  return { headline, list: recommendations };
};
