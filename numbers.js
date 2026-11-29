// Spoken numbers for ages. Speech engines often return words, not digits:
// "fifty eight", "యాభై ఎనిమిది", "पचास".
const NUM={
  units:{one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,
    "ఒకటి":1,"రెండు":2,"మూడు":3,"నాలుగు":4,"ఐదు":5,"ఆరు":6,"ఏడు":7,"ఎనిమిది":8,"తొమ్మిది":9},
  teens:{fifteen:15,sixteen:16,seventeen:17,eighteen:18,nineteen:19,
    "పదిహేను":15,"పదహారు":16,"పదిహేడు":17,"పద్దెనిమిది":18,"పంతొమ్మిది":19},
  tens:{twenty:20,thirty:30,forty:40,fifty:50,sixty:60,seventy:70,eighty:80,ninety:90,
    "ఇరవై":20,"ముప్పై":30,"నలభై":40,"యాభై":50,"అరవై":60,"డెబ్బై":70,"ఎనభై":80,"తొంభై":90,
    "बीस":20,"तीस":30,"चालीस":40,"पचास":50,"साठ":60,"सत्तर":70,"अस्सी":80,"नब्बे":90}
};
function wordsAge(s){
  const key=o=>Object.keys(o).sort((a,b)=>b.length-a.length).join("|");
  const re=new RegExp("("+key(NUM.tens)+")[\\s-]*("+key(NUM.units)+")?|("+key(NUM.teens)+")");
  const m=s.match(re);
  if(!m)return null;
  const n=m[3]?NUM.teens[m[3]]:NUM.tens[m[1]]+(m[2]?NUM.units[m[2]]:0);
  return n>=15&&n<=110?n:null;
}
