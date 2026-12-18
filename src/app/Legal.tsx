import {Shell} from "./(company)/shared";
import {nameFor,pathFor} from "./routes";
import s from "./legal.module.css";

const content = [
  [
    [["Veriler ve amaç","WhatsApp veya e-posta ile bize ulaştığınızda mesajınızı ve paylaştığınız iletişim bilgilerini alıyoruz. Amacımız talebinizi değerlendirmek ve size yanıt vermektir. Kötüye kullanımı önlemek için bağlantı bilgileri ve gönderim sayıları işlenebilir."],
    ["İşleme ve aktarım","Taleplerin iletilmesi için barındırma, istenmeyen gönderileri önleme ve e-posta hizmetlerinden yararlanılır."],
    ["Haklarınız","6698 sayılı Kanun’un 11. maddesi kapsamında verilerinizin işlenip işlenmediğini öğrenebilir, bilgi isteyebilir, işleme amacını ve aktarılan üçüncü kişileri öğrenebilirsiniz. Koşulları oluştuğunda düzeltme, silme veya yok etme, bu işlemlerin alıcılara bildirilmesi, yalnızca otomatik analizle aleyhinize oluşan sonuca itiraz ve zararın giderilmesini talep edebilirsiniz. Başvuru usulü hakkında bilgi için info@7gpartners.com adresine yazabilirsiniz."]],
    [["Data and purpose","When you contact us by WhatsApp or email, we use your message and contact details to assess and respond to your request. Connection details and submission counts may be processed to prevent abuse."],
    ["Processing and disclosure","Hosting, abuse prevention and email services support the enquiry process."],
    ["Your rights","Under Article 11 of Turkish Law No. 6698, you may ask whether your data is processed, request information, and learn why it is used and who receives it. Where applicable, you may request correction, deletion or destruction, notification to recipients and compensation for damage. You may object to an adverse outcome based solely on automated analysis. For information on how to apply, email info@7gpartners.com."]]
  ],
  [
    [["İletişim bilgileri","WhatsApp bağlantısı bir mesaj taslağı açar. Mesajı göndermek size bağlıdır. E-posta ile de yazabilirsiniz. Lütfen kimlik numarası, sağlık veya ödeme bilgisi göndermeyin."],
    ["Saklama ve güvenlik","Uygulama mesajları ayrı bir veritabanında saklamaz. İletiler e-posta sisteminde, teknik kayıtlar hizmet sağlayıcılarda kalabilir."],
    ["Bağlantılar","WhatsApp bağlantısında WhatsApp gizlilik politikası geçerlidir. Harita bağlantısını açtığınızda Google’ın kendi gizlilik uygulamaları geçerlidir. Bilgi ve talepler için info@7gpartners.com adresini kullanabilirsiniz."]],
    [["Enquiries","The WhatsApp link opens a message draft. You choose whether to send it. You can also email us. Please leave out identity numbers, health information and payment details."],
    ["Retention and security","The app does not keep a separate database of messages. Emails may remain in the mail system and providers may retain technical logs."],
    ["External links","WhatsApp’s privacy policy applies when you open WhatsApp. Google’s privacy practices apply when you open the map link. For questions or requests, email info@7gpartners.com."]]
  ],
  [
    [["Site tercihleri","Dil seçimi sayfa adresiyle belirlenir. Site uygulaması analiz, reklam veya dil tercihi çerezi yerleştirmez. Yazı tipleri ve fotoğraflar site üzerinden sunulur."],
    ["Teknik hizmetler","Barındırma ve erişim güvenliği hizmetleri teknik çerez kullanabilir."],
    ["Tercihlerinizi yönetme","Çerezleri tarayıcı ayarlarından silebilir veya engelleyebilirsiniz. Bazı erişim güvenliği işlevleri bu durumda çalışmayabilir."]],
    [["Site preferences","The page address determines your language. The application sets no analytics, advertising or language preference cookies. Fonts and photographs are served from the site."],
    ["Technical services","Hosting and access protection services may use technical cookies."],
    ["Your controls","You can delete or block cookies in your browser settings. Doing so may prevent some access protection features from working."]]
  ]
];
export default function Legal({i,en}:{i:number;en:boolean}){
 return <Shell en={en}><article className={s.legal}><h1>{nameFor(i,en)}</h1>
 {content[i-8][Number(en)].map(([heading,body])=><section key={heading}><h2>{heading}</h2><p>{body}</p></section>)}
 <a href={pathFor(3,en)}>{en?"Contact":"İletişim"} ↗</a></article></Shell>
}
