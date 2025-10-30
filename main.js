const questions = [
  { q: "مين أكتر واحد بتضحك معاه من غير سبب؟" },
  { q: "قول عادة غريبة في واحد من صحابك 😂" },
  { q: "مين أكتر واحد بتثق فيه ثقة عميانية؟" },
  { q: "لو الزمن رجع، أول حاجة هتغيّرها في صداقتكم إيه؟" },
  { q: "مين دايمًا بيتأخر؟" },
  { q: "بتروح لمين أول لما بتكون زعلان؟" },
  { q: "مين فيكم أكتر واحد بيحب الأكل؟" },
  { q: "قول سر صغير محدش يعرفه عنك 😏" },
  { q: "مين أكتر واحد بيعمل مقالب في الجروب؟" },
  { q: "لو هتسافر، تختار مين يسافر معاك؟" },
  { q: "مين يقدر يضحكك في أي وقت؟" },
  { q: "مين بيحب يكون هو المفضل عند الكل؟ 😎"},
  { q: "مين أكتر واحد كسلان؟ 😴" },
  { q: "لو هتدي لقب لواحد من صحابك، هيبقى إيه؟" },
  { q: "مين دايمًا بيبعت نكت في الجروب؟" },
  { q: "مين بيختفي كذا يوم ويرجع كأن مفيش حاجة حصلت؟" },
  { q: "إيه أكتر ذكرى مضحكة بينكم؟" },
  { q: "لو صداقتكم كانت فيلم، اسمه هيبقى إيه؟" },
  { q: "مين أكتر واحد غامض ومتعرفوش عنه كتير؟" },
  { q: "مين أكتر واحد بيحب يساعد الناس؟" },
  { q: "مين أكتر واحد عصبي في الجروب؟" },
  { q: "إيه أكتر حاجة بتميز كل صاحب عندك؟" },
  { q: "لو حصلت حاجة مهمة، أول واحد هتكلمه مين؟" },
  { q: "مين دايمًا بيعمل مشاكل بسيطة كده؟" },
  { q: "مين أكتر واحد عنده قصص غريبة؟" },
  { q: "مين بيعمل مقالب كتير؟" },
  { q: "إيه أكتر عادة مزعجة في واحد من صحابك؟" },
  { q: "مين بينصح الناس وهو نفسه مش بيسمع النصيحة 😂" },
  { q: "إيه أكتر موقف محرج حصل لكم مع بعض؟" },
  { q: "مين دايمًا مشغول ومبيردش؟" },
  { q: "مين دايمًا بيرفع المعنويات؟" },
  { q: "مين أكتر واحد هتزعل لو سافر بعيد؟" },
  { q: "مين أكتر واحد بيحب المفاجآت؟" },
  { q: "إيه أغرب حاجة عملتوها سوا؟" },
  { q: "مين بيفهمك من غير ما تتكلم؟" },
  { q: "لو هتقيّم صداقتكم من ١٠، هتديها كام؟" },
  { q: "مين أكتر واحد بيضحك بصوت عالي؟ 😂" },
  { q: "إيه أكتر عادة بتحبها في صاحبك؟" },
  { q: "وإيه أكتر عادة مش بتحبها في صحابك؟" },
  { q: "لو هتعمل تحدي مجنون، تختار مين معاك؟" },
  { q: "مين الشخص اللي مستحيل تزعل منه؟" },
  { q: "مين دايمًا عنده أعذار؟" },
  { q: "إيه أكتر حاجة خايف تخسرها في صداقتكم؟" },
  { q: "لو صداقتكم أغنية، هتكون أنهي أغنية؟ 🎵" },
  { q: "مين أول ما تشوفه بتبتسم؟" },
  { q: "مين أكتر واحد ردود أفعاله غريبة؟" },
  { q: "إيه الكلمة اللي دايمًا بتقولوها بينكم؟" },
  { q: "كان أول انطباع ليك عن صاحبك إيه؟" },
  { q: "مين أكتر واحد بيتكلم كتير؟ 😂" },
  { q: "مين أكتر واحد بيرد على الرسائل بعد سنة؟ 😂" },
];

const grid = document.getElementById("grid");
const modal = document.getElementById("modal");
const qTitle = document.getElementById("questionTitle");
const qText = document.getElementById("questionText");
const closeBtn = document.getElementById("closeBtn");
const doneBtn = document.getElementById("doneBtn");
const fin = document.getElementById("fin");
const done1 = document.getElementById("done1")

let answered = Array(questions.length).fill(false);
let current = null;

function renderGrid() {
  grid.innerHTML = "";
  questions.forEach((_, i) => {
    const box = document.createElement("div");
    box.className = "box" + (answered[i] ? " answered" : "");
    box.textContent = i + 1;
    box.onclick = () => openQuestion(i);
    grid.appendChild(box);
  });
}

function openQuestion(i) {
  current = i;
  qTitle.textContent = `السؤال رقم ${i + 1}`;
  qText.textContent = questions[i].q;
  modal.style.display = "flex";
}

closeBtn.onclick = () => (modal.style.display = "none");
doneBtn.onclick = () => {
  if (current !== null) answered[current] = true;
  modal.style.display = "none";
  renderGrid();
  check();
};

renderGrid();
const check = () =>{
  if(answered.every(a => a === true)){
    fin.style.display = "flex";
  }
}

done1.onclick = () => {
   location.reload();
}
