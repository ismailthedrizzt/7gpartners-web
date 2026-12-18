import {Shell} from "./(company)/shared";
import {nameFor,pathFor} from "./routes";
import s from "./legal.module.css";

const content = [
  [
    [["Veriler ve amaç","İletişim formunda adınızı, e-posta adresinizi, seçtiğiniz hizmeti ve mesajınızı doğrudan sizden elektronik ortamda alıyoruz. Amacımız talebinizi değerlendirmek ve size yanıt vermektir. Kötüye kullanımı önlemek için bağlantı bilgileri ve gönderim sayıları işlenebilir."],
    ["İşleme ve aktarım","Taleplerin iletilmesi için barındırma, istenmeyen gönderileri önleme ve e-posta hizmetlerinden yararlanılır. Veri sorumlusunun tam ticaret unvanı, uygulanacak hukuki sebepler, alıcı grupları ve yurt dışı aktarım koşulları yayımdan önce teyit edilecektir."],
    ["Haklarınız","6698 sayılı Kanun’un 11. maddesi kapsamında verilerinizin işlenip işlenmediğini öğrenebilir, bilgi isteyebilir, işleme amacını ve aktarılan üçüncü kişileri öğrenebilirsiniz. Koşulları oluştuğunda düzeltme, silme veya yok etme, bu işlemlerin alıcılara bildirilmesi, yalnızca otomatik analizle aleyhinize oluşan sonuca itiraz ve zararın giderilmesini talep edebilirsiniz. Başvuru usulü hakkında bilgi için info@7gpartners.com adresine yazabilirsiniz."]],
    [["Data and purpose","When you contact us online, we collect your name, email address, selected service and message directly from you to assess and respond to your request. Connection details and submission counts may be processed to prevent abuse."],
    ["Processing and disclosure","Hosting, abuse prevention and email services support the enquiry process. The controller’s full legal name, applicable legal grounds, recipient categories and conditions for international transfers are subject to confirmation before publication."],
    ["Your rights","Under Article 11 of Turkish Law No. 6698, you may ask whether your data is processed, request information, and learn why it is used and who receives it. Where applicable, you may request correction, deletion or destruction, notification to recipients and compensation for damage. You may object to an adverse outcome based solely on automated analysis. For information on how to apply, email info@7gpartners.com."]]
  ],
  [
    [["İletişim bilgileri","Mesajınızı seçtiğiniz konuyla birlikte iletişim posta kutusuna iletiriz. Bu form üzerinden pazarlama listesine kaydolmazsınız. Lütfen kimlik numarası, sağlık veya ödeme bilgisi göndermeyin."],
    ["Saklama ve güvenlik","Uygulama mesajları ayrı bir veritabanında saklamaz. İletiler e-posta sisteminde, teknik kayıtlar hizmet sağlayıcılarda kalabilir. Saklama ve imha süreleri ile yetkili alıcılar yayımdan önce teyit edilecektir."],
    ["Bağlantılar","Harita bağlantısını açtığınızda Google’ın kendi gizlilik uygulamaları geçerlidir. Bilgi ve talepler için info@7gpartners.com adresini kullanabilirsiniz."]],
    [["Enquiries","We forward your message and selected topic to the contact mailbox. Submitting this form does not subscribe you to marketing. Please leave out identity numbers, health information and payment details."],
    ["Retention and security","The app does not keep a separate database of messages. Emails may remain in the mail system and providers may retain technical logs. Retention periods, deletion schedules and authorised recipients require confirmation before publication."],
    ["External links","Google’s privacy practices apply when you open the map link. For questions or requests, email info@7gpartners.com."]]
  ],
  [
    [["Site tercihleri","Dil seçimi sayfa adresiyle belirlenir. Site uygulaması analiz, reklam veya dil tercihi çerezi yerleştirmez. Yazı tipleri ve fotoğraflar site üzerinden sunulur."],
    ["Teknik hizmetler","Barındırma ve erişim güvenliği hizmetleri teknik çerez kullanabilir. Canlı ortamda kullanılan çerezler ve süreleri yayından önce kontrol edilecektir."],
    ["Tercihlerinizi yönetme","Çerezleri tarayıcı ayarlarından silebilir veya engelleyebilirsiniz. Bazı erişim güvenliği işlevleri bu durumda çalışmayabilir."]],
    [["Site preferences","The page address determines your language. The application sets no analytics, advertising or language preference cookies. Fonts and photographs are served from the site."],
    ["Technical services","Hosting and access protection services may use technical cookies. The live environment’s cookies and expiry periods must be checked before launch."],
    ["Your controls","You can delete or block cookies in your browser settings. Doing so may prevent some access protection features from working."]]
  ]
];
export default function Legal({i,en}:{i:number;en:boolean}){
 return <Shell en={en}><article className={s.legal}><small>{en?"Draft for owner review":"İşletme onayı için taslak"}</small><h1>{nameFor(i,en)}</h1>
 {content[i-8][Number(en)].map(([heading,body])=><section key={heading}><h2>{heading}</h2><p>{body}</p></section>)}
 <a href={pathFor(3,en)}>{en?"Contact":"İletişim"} ↗</a></article></Shell>
}
