/* Rise · Emergency numbers by country, with state / province lists and a local (county / city) finder.
   Format: code: [name, main, police, ambulance, fire, crisisName, crisisNumber]
   '' means "use the main number". Verify every number for the countries you launch in. */
window.EMERGENCY = (function(){
const C = {
  US:['United States','911','911','911','911','988 Suicide & Crisis Lifeline','988'],
  CA:['Canada','911','911','911','911','9-8-8 Suicide Crisis Helpline','988'],
  MX:['Mexico','911','911','911','911','Línea de la Vida','8009112000'],
  PR:['Puerto Rico','911','911','911','911','988 Lifeline','988'],
  GU:['Guam','911','','','','',''],
  GB:['United Kingdom','999','999','999','999','Samaritans','116123'],
  IE:['Ireland','112','999','999','999','Samaritans','116123'],
  FR:['France','112','17','15','18','3114 (suicide prevention)','3114'],
  DE:['Germany','112','110','112','112','TelefonSeelsorge','08001110111'],
  IT:['Italy','112','113','118','115','',''],
  ES:['Spain','112','091','112','112','Línea 024','024'],
  PT:['Portugal','112','','','','',''],
  NL:['Netherlands','112','','','','113 Zelfmoordpreventie','0800 0113'],
  BE:['Belgium','112','101','112','112','',''],
  LU:['Luxembourg','112','113','112','112','',''],
  CH:['Switzerland','112','117','144','118','Die Dargebotene Hand / La Main Tendue','143'],
  AT:['Austria','112','133','144','122','',''],
  SE:['Sweden','112','','','','',''],
  NO:['Norway','112','112','113','110','',''],
  DK:['Denmark','112','','','','',''],
  FI:['Finland','112','','','','',''],
  IS:['Iceland','112','','','','',''],
  PL:['Poland','112','997','999','998','',''],
  CZ:['Czechia','112','158','155','150','',''],
  SK:['Slovakia','112','158','155','150','',''],
  HU:['Hungary','112','107','104','105','',''],
  RO:['Romania','112','','','','',''],
  BG:['Bulgaria','112','','','','',''],
  GR:['Greece','112','100','166','199','',''],
  HR:['Croatia','112','192','194','193','',''],
  SI:['Slovenia','112','113','112','112','',''],
  RS:['Serbia','112','192','194','193','',''],
  UA:['Ukraine','112','102','103','101','',''],
  RU:['Russia','112','102','103','101','',''],
  TR:['Türkiye','112','','','','',''],
  IL:['Israel','100','100','101','102','',''],
  EG:['Egypt','122','122','123','180','',''],
  SA:['Saudi Arabia','911','999','997','998','',''],
  AE:['United Arab Emirates','999','999','998','997','',''],
  QA:['Qatar','999','','','','',''],
  KW:['Kuwait','112','','','','',''],
  BH:['Bahrain','999','','','','',''],
  OM:['Oman','9999','','','','',''],
  JO:['Jordan','911','','','','',''],
  LB:['Lebanon','112','112','140','175','',''],
  IR:['Iran','110','110','115','125','',''],
  PK:['Pakistan','15','15','1122','16','',''],
  IN:['India','112','100','108','101','Tele-MANAS','14416'],
  BD:['Bangladesh','999','','','','',''],
  LK:['Sri Lanka','119','119','1990','110','',''],
  NP:['Nepal','100','100','102','101','',''],
  CN:['China','110','110','120','119','',''],
  HK:['Hong Kong','999','','','','',''],
  TW:['Taiwan','110','110','119','119','',''],
  JP:['Japan','110','110','119','119','',''],
  KR:['South Korea','112','112','119','119','',''],
  PH:['Philippines','911','911','911','911','NCMH Crisis Hotline','1553'],
  VN:['Vietnam','113','113','115','114','',''],
  TH:['Thailand','191','191','1669','199','',''],
  MY:['Malaysia','999','','','','',''],
  SG:['Singapore','999','999','995','995','',''],
  ID:['Indonesia','112','110','119','113','',''],
  AU:['Australia','000','000','000','000','Lifeline','131114'],
  NZ:['New Zealand','111','111','111','111','Need to Talk? (call or text)','1737'],
  NG:['Nigeria','112','112','112','112','',''],
  GH:['Ghana','112','191','193','192','',''],
  KE:['Kenya','999','999','999','999','',''],
  ZA:['South Africa','112','10111','10177','10177','SADAG','0800567567'],
  ET:['Ethiopia','991','991','907','939','',''],
  UG:['Uganda','112','999','112','112','',''],
  TZ:['Tanzania','112','','','','',''],
  RW:['Rwanda','112','112','912','112','',''],
  ZW:['Zimbabwe','999','995','994','993','',''],
  MA:['Morocco','19','19','15','15','',''],
  DZ:['Algeria','17','17','14','14','',''],
  TN:['Tunisia','197','197','190','198','',''],
  SN:['Senegal','17','17','1515','18','',''],
  LR:['Liberia','911','','','','',''],
  BR:['Brazil','190','190','192','193','CVV','188'],
  AR:['Argentina','911','911','107','100','',''],
  CL:['Chile','133','133','131','132','',''],
  CO:['Colombia','123','','','','',''],
  PE:['Peru','105','105','106','116','',''],
  VE:['Venezuela','911','','','','',''],
  EC:['Ecuador','911','','','','',''],
  BO:['Bolivia','110','110','118','119','',''],
  PY:['Paraguay','911','','','','',''],
  UY:['Uruguay','911','','','','',''],
  CR:['Costa Rica','911','','','','',''],
  PA:['Panama','911','','','','',''],
  HN:['Honduras','911','','','','',''],
  SV:['El Salvador','911','','','','',''],
  GT:['Guatemala','110','110','128','122','',''],
  NI:['Nicaragua','118','118','128','115','',''],
  DO:['Dominican Republic','911','','','','',''],
  CU:['Cuba','106','106','104','105','',''],
  JM:['Jamaica','119','119','110','110','',''],
  TT:['Trinidad and Tobago','999','999','811','990','',''],
};

/* States / provinces. In these countries the emergency number is the same everywhere,
   so each region shows the national numbers plus anything region-specific. */
const R = {
  US:{label:'State / territory', note:'911 works in every state, county and city. Many cities also use 311 for non-emergencies. Poison Control: 1-800-222-1222.',
      extra:[['Poison Control','18002221222'],['SAMHSA addiction helpline','18006624357']],
      list:['Alabama','Alaska','Arizona','Arkansas','California','Colorado','Connecticut','Delaware','District of Columbia','Florida','Georgia','Hawaii','Idaho','Illinois','Indiana','Iowa','Kansas','Kentucky','Louisiana','Maine','Maryland','Massachusetts','Michigan','Minnesota','Mississippi','Missouri','Montana','Nebraska','Nevada','New Hampshire','New Jersey','New Mexico','New York','North Carolina','North Dakota','Ohio','Oklahoma','Oregon','Pennsylvania','Rhode Island','South Carolina','South Dakota','Tennessee','Texas','Utah','Vermont','Virginia','Washington','West Virginia','Wisconsin','Wyoming','American Samoa','Guam','Northern Mariana Islands','Puerto Rico','U.S. Virgin Islands']},
  CA:{label:'Province / territory', note:'911 works in every province and territory. Most provinces also have 811 for non-urgent health advice.',
      extra:[['Health advice line (most provinces)','811']],
      list:['Alberta','British Columbia','Manitoba','New Brunswick','Newfoundland and Labrador','Northwest Territories','Nova Scotia','Nunavut','Ontario','Prince Edward Island','Quebec','Saskatchewan','Yukon']},
  MX:{label:'State', note:'911 works in every Mexican state.',
      list:['Aguascalientes','Baja California','Baja California Sur','Campeche','Chiapas','Chihuahua','Ciudad de México','Coahuila','Colima','Durango','Guanajuato','Guerrero','Hidalgo','Jalisco','México','Michoacán','Morelos','Nayarit','Nuevo León','Oaxaca','Puebla','Querétaro','Quintana Roo','San Luis Potosí','Sinaloa','Sonora','Tabasco','Tamaulipas','Tlaxcala','Veracruz','Yucatán','Zacatecas']},
  AU:{label:'State / territory', note:'000 works in every state and territory (112 also works from mobiles). Police assistance (non-urgent): 131 444 in most states.',
      extra:[['Police assistance (non-urgent, most states)','131444']],
      list:['Australian Capital Territory','New South Wales','Northern Territory','Queensland','South Australia','Tasmania','Victoria','Western Australia']},
  GB:{label:'Nation', note:'999 and 112 work everywhere in the UK. 101 = police non-emergency. 111 = urgent medical advice (NHS).',
      extra:[['Police non-emergency','101'],['NHS urgent medical advice','111']],
      list:['England','Scotland','Wales','Northern Ireland']},
  IN:{label:'State / union territory', note:'112 is the single emergency number across India. 108 = ambulance in most states.',
      list:['Andhra Pradesh','Arunachal Pradesh','Assam','Bihar','Chhattisgarh','Delhi','Goa','Gujarat','Haryana','Himachal Pradesh','Jammu and Kashmir','Jharkhand','Karnataka','Kerala','Ladakh','Madhya Pradesh','Maharashtra','Manipur','Meghalaya','Mizoram','Nagaland','Odisha','Puducherry','Punjab','Rajasthan','Sikkim','Tamil Nadu','Telangana','Tripura','Uttar Pradesh','Uttarakhand','West Bengal']},
  NG:{label:'State', note:'112 is the national emergency number in every Nigerian state.',
      list:['Abia','Abuja (FCT)','Adamawa','Akwa Ibom','Anambra','Bauchi','Bayelsa','Benue','Borno','Cross River','Delta','Ebonyi','Edo','Ekiti','Enugu','Gombe','Imo','Jigawa','Kaduna','Kano','Katsina','Kebbi','Kogi','Kwara','Lagos','Nasarawa','Niger','Ogun','Ondo','Osun','Oyo','Plateau','Rivers','Sokoto','Taraba','Yobe','Zamfara']},
  BR:{label:'State', note:'190 police, 192 ambulance (SAMU) and 193 fire work in every state.',
      list:['Acre','Alagoas','Amapá','Amazonas','Bahia','Ceará','Distrito Federal','Espírito Santo','Goiás','Maranhão','Mato Grosso','Mato Grosso do Sul','Minas Gerais','Pará','Paraíba','Paraná','Pernambuco','Piauí','Rio de Janeiro','Rio Grande do Norte','Rio Grande do Sul','Rondônia','Roraima','Santa Catarina','São Paulo','Sergipe','Tocantins']},
  DE:{label:'State', note:'112 (fire / ambulance) and 110 (police) work in every German state. 116 117 = out-of-hours doctor.',
      extra:[['Out-of-hours doctor','116117']],
      list:['Baden-Württemberg','Bavaria','Berlin','Brandenburg','Bremen','Hamburg','Hesse','Lower Saxony','Mecklenburg-Vorpommern','North Rhine-Westphalia','Rhineland-Palatinate','Saarland','Saxony','Saxony-Anhalt','Schleswig-Holstein','Thuringia']},
  ZA:{label:'Province', note:'10111 police and 10177 ambulance work in every province. 112 works from any mobile.',
      list:['Eastern Cape','Free State','Gauteng','KwaZulu-Natal','Limpopo','Mpumalanga','North West','Northern Cape','Western Cape']},
  PH:{label:'Region', note:'911 works nationwide.', list:['Metro Manila','Luzon','Visayas','Mindanao']},
};

/* Guess the country from the phone's language / time zone (no permission needed). */
const TZ = {'America/New_York':'US','America/Chicago':'US','America/Denver':'US','America/Phoenix':'US','America/Los_Angeles':'US','America/Anchorage':'US','Pacific/Honolulu':'US','America/Detroit':'US','America/Indiana/Indianapolis':'US','America/Boise':'US',
  'America/Toronto':'CA','America/Vancouver':'CA','America/Edmonton':'CA','America/Winnipeg':'CA','America/Halifax':'CA','America/St_Johns':'CA','America/Regina':'CA','America/Mexico_City':'MX','America/Tijuana':'MX','America/Monterrey':'MX','America/Cancun':'MX',
  'Europe/London':'GB','Europe/Dublin':'IE','Europe/Paris':'FR','Europe/Berlin':'DE','Europe/Rome':'IT','Europe/Madrid':'ES','Europe/Lisbon':'PT','Europe/Amsterdam':'NL','Europe/Brussels':'BE','Europe/Zurich':'CH','Europe/Vienna':'AT','Europe/Stockholm':'SE','Europe/Oslo':'NO','Europe/Copenhagen':'DK','Europe/Helsinki':'FI','Europe/Warsaw':'PL','Europe/Prague':'CZ','Europe/Budapest':'HU','Europe/Bucharest':'RO','Europe/Sofia':'BG','Europe/Athens':'GR','Europe/Kiev':'UA','Europe/Kyiv':'UA','Europe/Moscow':'RU','Europe/Istanbul':'TR',
  'Asia/Jerusalem':'IL','Africa/Cairo':'EG','Asia/Riyadh':'SA','Asia/Dubai':'AE','Asia/Qatar':'QA','Asia/Kuwait':'KW','Asia/Karachi':'PK','Asia/Kolkata':'IN','Asia/Calcutta':'IN','Asia/Dhaka':'BD','Asia/Colombo':'LK','Asia/Kathmandu':'NP','Asia/Shanghai':'CN','Asia/Hong_Kong':'HK','Asia/Taipei':'TW','Asia/Tokyo':'JP','Asia/Seoul':'KR','Asia/Manila':'PH','Asia/Ho_Chi_Minh':'VN','Asia/Bangkok':'TH','Asia/Kuala_Lumpur':'MY','Asia/Singapore':'SG','Asia/Jakarta':'ID','Asia/Tehran':'IR',
  'Australia/Sydney':'AU','Australia/Melbourne':'AU','Australia/Brisbane':'AU','Australia/Perth':'AU','Australia/Adelaide':'AU','Australia/Hobart':'AU','Australia/Darwin':'AU','Pacific/Auckland':'NZ',
  'Africa/Lagos':'NG','Africa/Accra':'GH','Africa/Nairobi':'KE','Africa/Johannesburg':'ZA','Africa/Addis_Ababa':'ET','Africa/Kampala':'UG','Africa/Dar_es_Salaam':'TZ','Africa/Kigali':'RW','Africa/Harare':'ZW','Africa/Casablanca':'MA','Africa/Algiers':'DZ','Africa/Tunis':'TN','Africa/Dakar':'SN','Africa/Monrovia':'LR',
  'America/Sao_Paulo':'BR','America/Argentina/Buenos_Aires':'AR','America/Santiago':'CL','America/Bogota':'CO','America/Lima':'PE','America/Caracas':'VE','America/Guayaquil':'EC','America/La_Paz':'BO','America/Asuncion':'PY','America/Montevideo':'UY','America/Costa_Rica':'CR','America/Panama':'PA','America/Tegucigalpa':'HN','America/El_Salvador':'SV','America/Guatemala':'GT','America/Managua':'NI','America/Santo_Domingo':'DO','America/Havana':'CU','America/Jamaica':'JM','America/Port_of_Spain':'TT','America/Puerto_Rico':'PR','Pacific/Guam':'GU'};
function guess(){
  try{ const z=Intl.DateTimeFormat().resolvedOptions().timeZone; if(TZ[z]) return TZ[z]; }catch(e){}
  for(const l of (navigator.languages||[navigator.language||''])){ const m=/[-_]([A-Z]{2})$/i.exec(l); if(m && C[m[1].toUpperCase()]) return m[1].toUpperCase(); }
  return 'US';
}
/* Optional: "Use my location" → country, state and county/city (free, no key). */
async function locate(){
  const pos = await new Promise((ok,no)=>navigator.geolocation ? navigator.geolocation.getCurrentPosition(ok,no,{timeout:12000,maximumAge:6e5}) : no(new Error('no geolocation')));
  const {latitude:lat, longitude:lon} = pos.coords;
  const r = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`);
  const j = await r.json();
  const admin = (j.localityInfo&&j.localityInfo.administrative)||[];
  const county = (admin.find(a=>/county|district|parish|borough|municipality/i.test(a.description||'')&&a.adminLevel>=5)||{}).name || '';
  return { country:(j.countryCode||'').toUpperCase(), region:j.principalSubdivision||'', county, city:j.city||j.locality||'', lat, lon };
}
function get(code){ const c=C[code]; if(!c) return null;
  return { code, name:c[0], main:c[1], police:c[2]||c[1], ambulance:c[3]||c[1], fire:c[4]||c[1], crisisName:c[5], crisis:c[6], regions:R[code]||null }; }
function list(){ return Object.keys(C).map(k=>[k,C[k][0]]).sort((a,b)=>a[1].localeCompare(b[1])); }
return { get, list, guess, locate };
})();
