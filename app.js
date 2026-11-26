const $=id=>document.getElementById(id);
$("clear").addEventListener("click",()=>{$("phone").value="";$("phone").focus();$("results").classList.add("hidden");$("error").textContent=""});
$("scan").addEventListener("click",()=>{
 const raw=$("phone").value.trim();$("error").textContent="";$("results").classList.add("hidden");
 if(!raw){$("error").textContent="اول شماره تلفن را وارد کن.";return}
 if(!window.libphonenumber||!libphonenumber.parsePhoneNumberFromString){$("error").textContent="کتابخانه بررسی شماره بارگذاری نشد؛ اینترنت را بررسی کن.";return}
 try{
  let input=raw.replace(/[۰-۹]/g,d=>"۰۱۲۳۴۵۶۷۸۹".indexOf(d)).replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d));
  if(input.startsWith("00"))input="+"+input.slice(2);
  if(!input.startsWith("+"))input="+"+input.replace(/\D/g,"");
  const p=libphonenumber.parsePhoneNumberFromString(input);
  if(!p){$("error").textContent="شماره قابل شناسایی نیست. کد کشور را هم وارد کن.";return}
  const names={IR:"ایران 🇮🇷",AZ:"آذربایجان 🇦🇿",US:"آمریکا 🇺🇸",GB:"بریتانیا 🇬🇧",TR:"ترکیه 🇹🇷",DE:"آلمان 🇩🇪",FR:"فرانسه 🇫🇷",CA:"کانادا 🇨🇦",AE:"امارات 🇦🇪"};
  $("country").textContent=names[p.country]||p.country||"نامشخص";
  $("calling").textContent="+"+p.countryCallingCode;
  $("type").textContent=p.isPossible()?(p.isValid()?"ساختار معتبر":"طول احتمالی؛ اعتبار نامشخص"):"طول نامعتبر";
  $("formatted").textContent=p.formatInternational();
  $("validity").textContent=p.isValid()?"ساختار معتبر":"نیازمند بررسی";
  $("carrier").textContent="از پیش‌شماره به‌تنهایی قابل اعتماد نیست";
  $("results").classList.remove("hidden");
  $("results").scrollIntoView({behavior:"smooth",block:"start"});
 }catch(e){$("error").textContent="شماره قابل پردازش نیست؛ با کد کشور واردش کن."}
});
if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));