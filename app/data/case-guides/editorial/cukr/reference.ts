import {
  cukrArticle42xSource,
  cukrArticle42xUrl,
  cukrFilingClarificationSource,
  cukrFilingClarificationUrl,
} from "~/data/shared/cukr-filing-protection"
import type {
  CaseGuideCondition,
  CaseGuideDeadline,
  CaseGuideNegativeBranch,
  CaseGuideSource,
} from "../../types"
import { createLegalTextAuthor } from "~/data/legal-library/legal-text"
import { createEvidenceDocumentTextAuthor } from "~/data/document-library/legal-text"
import { cukrSource as source, law } from "./documents"

const kpa = createLegalTextAuthor("kpa")
const work = createLegalTextAuthor("powierzanie-pracy")
const documents = createEvidenceDocumentTextAuthor()

export const cukrConditions: CaseGuideCondition[] = [
  {
    condition: "Право на захист та історія UKR для дорослого заявника",
    factToEstablish:
      "У прикладі громадянин України має безперервний UKR від 15.03.2024; статус був на 04.06.2025, при заяві й до отримання карти.",
    evidence: documents.text`Перевірені реєстрові відомості, ${documents.document("passport", "чинний паспорт")} та робоча хронологія. Виїздів не було. Окремої довідки про всю історію або її завантаження приклад не встановлює.`,
    risk: "Нинішній UKR не доводить минулих дат. Для дитини, народженої в Польщі, діє окрема категорія.",
    law: law.text`${law.external("Art. 42c", source + "#page=21")} та ${law.external("art. 42d", source + "#page=22")}.`,
  },
  {
    condition: "Повні й актуальні дані реєстрів",
    factToEstablish:
      "Після квітневої заміни паспорта старі реквізити у PESEL виправлено 12.05.2026. Відбитки й зразок підпису дорослого заявника вже збережені.",
    evidence: documents.text`${documents.document("passport", "Чинний паспорт")} та повторна перевірка реєстру до подання. Наявність відбитків і підпису встановлено в реєстрі; нових біометричних форм заявник не подавав.`,
    risk: "Чернетка з новим номером не змінює старого запису PESEL. Зразок підпису та електронний підпис заяви не взаємозамінні.",
    law: law.text`${law.external("Art. 42g", source + "#page=25")} і ${law.external("art. 42h", source + "#page=29")}.`,
  },
  {
    condition: "Належне подання та обидва платежі",
    factToEstablish:
      "15.05.2026 власна заява підписана й відправлена через MOS. До неї додані фото та докази сплати 100 zł і 340 zł.",
    evidence: documents.text`${documents.document("cukr-application", "Збережена заява у PDF/XML")}, ${documents.document("upo", "UPO від 15.05")}, фото та два платіжні підтвердження від 14.05. UPO отримано після надсилання, воно не є початковим вкладенням.`,
    risk: "Несплата має спеціальний наслідок відмови. Відправлення паперу чи електронного листа не замінює MOS.",
    law: law.text`${law.external("Art. 42e", source + "#page=22")}, ${law.external("art. 42f", source + "#page=23")} і ${law.external("art. 42s", source + "#page=32")}.`,
  },
  {
    condition: "Відсутність підстав відмови",
    factToEstablish:
      "Для завершеного прикладу прийнято, що орган не встановив заборонних записів або безпекових перешкод, усі інші умови підтверджено.",
    evidence:
      "Перевірки органу й компетентних служб. Приватна матриця доказів сама не засвідчує результатів цих перевірок.",
    risk: "Належно відправлена заява не гарантує позитивного результату. Для спеціальної дитячої категорії перелік відмов відрізняється.",
    law: law.text`${law.external("Art. 42e", source + "#page=22")} і ${law.external("art. 42j", source + "#page=29")}.`,
  },
  {
    condition: "Отримання карти в межах окремого строку",
    factToEstablish:
      "Карту видано 10.08.2026, інформацію про готовність надано 17.08.2026, карту отримано 28.08.2026.",
    evidence: documents.text`${documents.document("residence-card", "Фізична карта CUKR")} зі строком, окремо інформація органу, доступна від 17.08, та робочий запис про отримання 28.08. Стандартної довідки про готовність або отримання приклад не передбачає.`,
    risk: "Отримання створює дозвіл лише до кінця строку карти. Воно не починає нових трьох років.",
    law: law.text`${law.external("Art. 42p", source + "#page=31")} і ${law.external("art. 42r", source + "#page=31")}.`,
  },
]

export const cukrDeadlines: CaseGuideDeadline[] = [
  {
    stageId: "status",
    period: "7 днів",
    trigger: "від початку роботи за правилами повідомлення PUP",
    action: "Роботодавець подає powiadomienie",
    consequence:
      "Це окремий обов'язок щодо роботи до переходу. CUKR не виправляє попереднього порушення.",
    law: work.text`${work.article("5a", "Art. 5a")}; спеціальні правила технічного збою та зміни умов перевіряють окремо.`,
  },
  {
    stageId: "filing",
    period: "до 04.03.2027",
    trigger: law.text`часова умова спеціального правила законності перебування за ${law.external("art. 42x", cukrArticle42xUrl)} (включно)`,
    action: "Подати належну заяву через MOS",
    consequence:
      "Належне подання охопленою особою до цієї дати має спеціальний наслідок законності перебування до визначеного законом завершення. Після 04.03.2027 подання можливе за виконання умов закону, але ця спеціальна підстава не виникає. Це не готова карта для подорожі.",
    law: law.text`${law.external("Art. 42x", cukrArticle42xUrl)}; ${law.external("UdSC: подання після 4 березня 2027 року", cukrFilingClarificationUrl)}.`,
  },
  {
    stageId: "evidence",
    period: "понад 30 днів",
    trigger: "виїзд із Польщі до отримання CUKR при збереженні UKR",
    action: "Оцінити вплив поїздки на тимчасовий захист",
    consequence:
      "UdSC пояснює, що такий виїзд може позбавити UKR. Подання CUKR не скасовує перевірки чинної підстави захисту.",
    law: law.text`${law.external("UdSC: поїздки під час очікування", "https://www.gov.pl/web/udsc/cukr-QA")}; ${law.external("art. 42c", source + "#page=21")}.`,
  },
  {
    stageId: "procedure",
    period: "180 днів",
    trigger: "належне подання, яке відповідає реєстровим вимогам і підписане",
    action: "Видача карти або відмова",
    consequence:
      "Це строк розгляду за спеціальним законом, а не мінімальне очікування і не гарантія фактичного отримання в цей день.",
    law: law.text`${law.external("Art. 42l", source + "#page=30")} у зв'язку з ${law.external("art. 42g ust. 1 і 2", source + "#page=25")}.`,
  },
  {
    stageId: "decision",
    period: "60 днів",
    trigger: "від дня, коли орган надав інформацію про можливість отримання",
    action: "Отримати карту",
    consequence:
      "За неотримання карту анулюють без повернення обох оплат; перехід на дозвіл через отримання не відбудеться.",
    law: law.text`${law.external("Art. 42r ust. 2", source + "#page=32")}.`,
  },
  {
    stageId: "decision",
    period: "14 днів",
    trigger: "від належного вручення decyzji про відмову",
    action: "Подати odwołanie до Szefa UdSC через wojewodę",
    consequence:
      "Цей строк стосується оскарження відмови, а не отримання готової карти. Поновлення потребує власних підстав і своєчасного прохання.",
    law: kpa.text`${kpa.article("129", "Art. 129 KPA")}; ${law.external("art. 42o ust. 4", source + "#page=31")}.`,
  },
  {
    stageId: "decision",
    period: "15 робочих днів",
    trigger: "зміна місця перебування власника виданої карти CUKR",
    action: "Повідомити wojewodę, який видав карту",
    consequence:
      "За невиконання листи у провадженні, розпочатому після видачі карти, вважаються врученими за попередньою адресою.",
    law: law.text`${law.external("Art. 42u", source + "#page=33")}.`,
  },
  {
    stageId: "decision",
    period: "щонайменше 6 місяців",
    trigger: "виїзд із Польщі на цей період після переходу на CUKR",
    action: "Оцінити підставу відкликання дозволу",
    consequence:
      "Це законна підстава cofnięcia zezwolenia. Рішення про відкликання приймає wojewoda, який видав карту.",
    law: law.text`${law.external("Art. 42t", source + "#page=32")}.`,
  },
]

export const cukrAlternatives: CaseGuideNegativeBranch[] = [
  {
    title: "Історія UKR не підтверджує категорію",
    trigger: "Немає потрібного статусу на дату або безперервного періоду.",
    consequence:
      "Поточна робота чи велика кількість документів не замінюють невиконаної умови.",
    response:
      "Відрізніть помилку реєстру від справжньої відсутності умови. Інший дозвіл оцінюють за його власною підставою; нова заява не відновлює історії автоматично.",
  },
  {
    title: "Несплата або неналежний спосіб подання",
    trigger: "Не сплачено потрібну суму або заява надіслана поза MOS.",
    consequence: law.text`${law.external("Art. 42e", source + "#page=22")} передбачає відмову через несплату, а ${law.external("art. 42f ust. 7", source + "#page=25")} залишення неналежно надісланої заяви без розгляду. Це різні підстави.`,
    response:
      "Спочатку встановіть фактичний результат і причину. Повторне подання не є універсальним виправленням, доки попередня справа не завершена та не перевірено строк і чинні умови.",
  },
  {
    title: "Орган надіслав wezwanie",
    trigger: "Потрібна конкретна відповідь або дія в названий строк.",
    consequence:
      "Наслідок невиконання визначає правова підстава вимоги, а не саме слово wezwanie.",
    response:
      "Зіставте кожен пункт із доказом і відповіддю. Збережіть пакет та підтвердження належного подання.",
    material: {
      label: "Розбір wezwania",
      description: "Вимога, строк і відповідь у конкретному листі.",
      href: "/map/wezwanie-workflow",
    },
  },
  {
    title: "Відмова або неотримана карта",
    trigger:
      "Вручено decyzję про відмову або минуло 60 днів без отримання карти.",
    consequence:
      "Відмова відкриває звичайний адміністративний шлях оскарження. Неотримання має окремий наслідок анулювання карти без переходу на дозвіл.",
    response:
      "Не підміняйте один випадок іншим. Для відмови встановіть вручення, підставу й строк odwołania; для неотримання спочатку перевірте дату доступності повідомлення та фактичне завершення.",
  },
]

export const cukrSources: CaseGuideSource[] = [
  {
    label: "Specustawa: CUKR",
    url: source,
    note: "Текст зі змінами, опрацьований Sejm 22.05.2026. 10.09.2026 звірено розмежування реєстрових перевірок, вкладень, видачі, інформації про отримання, особистого отримання та адресного повідомлення. Це перевірка обраної справи, не нова дата всієї бази права.",
  },
  {
    label: "Початок застосування CUKR",
    url: "https://eli.gov.pl/eli/MP/2026/371/ogl",
    note: "Комунікат визначає 04.05.2026 як день запуску передбачених технічних рішень.",
  },
  {
    label: "Форма та технічні вимоги CUKR",
    url: "https://eli.gov.pl/eli/DU/2026/530/ogl",
    note: "Спеціальна форма заяви на карту, відмінна від заяви на звичайний тимчасовий дозвіл.",
  },
  {
    label: "UdSC: запитання й відповіді про CUKR",
    url: "https://www.gov.pl/web/udsc/cukr-QA",
    note: "10.09.2026 звірено пояснення реєстрових даних, перенесення наявної біометрії, двох оплат, спеціального MOS та отримання. Канал індивідуального повідомлення про готовність у прикладі не визначено.",
  },
  cukrArticle42xSource,
  cukrFilingClarificationSource,
  {
    label: "Зміни щодо захисту та підтвердження особи",
    url: "https://eli.gov.pl/eli/DU/2026/203/ogl",
    note: "Перехідні правила 2026 року. Оновлення паспорта і відновлення втраченого статусу потребують різних підстав.",
  },
  {
    label: "KPA",
    url: "https://eli.gov.pl/eli/DU/2025/1691/ogl",
    note: "Вручення, вимоги, подання та адміністративне оскарження з урахуванням спеціальних правил CUKR.",
  },
]
