import Top from "./Top.jsx"
import Contact from "./Contact.jsx"

function App() {
  return (
    <>
      <Top/>
      <Contact 
      Img = "src/leh.jpg"
      location="INDIA" 
      nam="Leh Ladakh" 
      Maps="https://maps.app.goo.gl/tr2kbhhC1eTbobPf6" 
      datew = "12 Jan,2025 - 24 Jan,2025"
      info = "Leh-Ladakh is a high-altitude desert region in the Himalayas, known for its stark, stunning landscapes, clear blue skies, Buddhist monasteries, and challenging adventure routes, with Leh serving as the capital city and primary hub for tourism, popular for motorbiking, trekking, and cultural immersion amidst dramatic mountain scenery. It's a place of extreme weather, requiring careful preparation for altitude sickness and cold, offering unique experiences like visiting Nubra Valley, Pangong Lake, and ancient monasteries, with peak travel in summer. "
      />

      <Contact 
      Img = "src/green.jpg"
      location="GREENLAND" 
      nam="Nuuk" 
      Maps="https://maps.app.goo.gl/tr2kbhhC1eTbobPf6" 
      datew = "27 May,2025 - 8 Jun,2025"
      info = "Nuuk is the capital and largest city of Greenland, located on the southwest coast where a vast fjord system meets the Labrador Sea, known for its colorful houses, stunning mountain backdrops (like Sermitsiaq), rich Inuit and Norse history, and being one of the world's northernmost capitals. It serves as Greenland's economic and cultural hub, blending modern life with accessible Arctic nature, offering activities like whale watching, hiking, and glacier exploration, while housing the University of Greenland and the national parliament. "
      />

      <Contact 
      Img = "src/swiss.jpg"
      location="SWITZERLAND" 
      nam="Jungfrau" 
      Maps="https://maps.app.goo.gl/tr2kbhhC1eTbobPf6" 
      datew = "1 Oct,2025 - 21 Nov,2025"
      info = "Jungfrau is a majestic 4,158m (13,642 ft) peak in the Swiss Alps, part of the famous Oberland Trinity with the Eiger and Mönch, forming a dramatic backdrop to the Grindelwald and Lauterbrunnen valleys, and is a major tourist hub known for its stunning scenery, historic Jungfrau Railway (Europe's highest), and the UNESCO World Heritage Swiss Alps Jungfrau-Aletsch region. It offers alpine experiences like hiking, skiing, and glacier exploration, with the Jungfraujoch (Top of Europe) accessible by train. "
      />
    </>
  )
}

export default App
