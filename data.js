// Text tables (Telugu, Hindi, English) and the simplified scheme rulebook.
const LG=[{n:"English",sr:"en-IN"},{n:"हिन्दी",sr:"hi-IN"},{n:"తెలుగు",sr:"te-IN"}];
const F=["age","gender","marital","job","land","ration"];
const T={
hello:["Namaste. Tell me about yourself and I will tell you what help you may get.","नमस्ते। अपने बारे में बताइए, मैं बताऊँगा कि आपको कौन सी मदद मिल सकती है।","నమస్తే. మీ గురించి చెప్పండి, మీకు ఏ సహాయం అందవచ్చో నేను చెబుతాను."],
tap:["Tap and speak","दबाकर बोलिए","నొక్కి మాట్లాడండి"],
listen:["Listening…","सुन रहा हूँ…","వింటున్నాను…"],
nohear:["I could not hear you clearly. Please try again closer to the phone.","साफ़ सुनाई नहीं दिया। फ़ोन के पास आकर फिर बोलिए।","స్పష్టంగా వినబడలేదు. ఫోన్ దగ్గరగా మళ్లీ మాట్లాడండి."],
tapmode:["Let us answer by tapping.","चलिए, बटन दबाकर बताइए।","బటన్లు నొక్కి చెబుదాం."],
nosr:["Voice input is not supported in this browser. Use Chrome, or answer by tapping.","इस ब्राउज़र में आवाज़ से इनपुट नहीं चलता। Chrome में खोलें, या बटन दबाइए।","ఈ బ్రౌజర్‌లో వాయిస్ ఇన్‌పుట్ పనిచేయదు. Chrome వాడండి, లేదా బటన్లు నొక్కండి."],
said:["I understood:","मैंने समझा:","నాకు అర్థమైంది:"],
ok:["Is this correct?","क्या यह सही है?","ఇది సరైనదేనా?"],
yes:["Yes","हाँ","అవును"],no:["No","नहीं","కాదు"],
yrs:["years","साल","సంవత్సరాలు"],
trust:["We never ask for Aadhaar numbers, OTPs or bank details. Nothing is stored.","हम आधार नंबर, OTP या बैंक की जानकारी कभी नहीं माँगते। कुछ भी सेव नहीं होता।","మేము ఆధార్ నంబర్, OTP, బ్యాంకు వివరాలు ఎప్పుడూ అడగము. ఏదీ సేవ్ కాదు."],
sample:["Try a sample","नमूना आज़माएँ","నమూనా ప్రయత్నించండి"],
tapq:["Answer by tapping","बटन दबाकर बताइए","నొక్కి చెప్పండి"],
heard:["You said","आपने कहा","మీరు చెప్పింది"],
intro:["You may qualify for these schemes.","आप इन योजनाओं के पात्र हो सकते हैं।","మీరు ఈ పథకాలకు అర్హులు కావచ్చు."],
more:["Documents and where to apply are on each card. Tap the speaker to hear them.","कागज़ात और आवेदन की जगह हर कार्ड पर है। सुनने के लिए स्पीकर दबाइए।","పత్రాలు, దరఖాస్తు చేసే చోటు ప్రతి కార్డులో ఉన్నాయి. వినడానికి స్పీకర్ నొక్కండి."],
none:["I could not find a match. Please visit your nearest Common Service Centre.","कोई योजना नहीं मिली। कृपया नज़दीकी जन सेवा केंद्र (CSC) जाएँ।","సరిపోయే పథకం కనబడలేదు. దగ్గరలోని CSC కి వెళ్లండి."],
disc:["This is guidance only. Please confirm at the office.","यह केवल जानकारी है। कृपया दफ़्तर में पक्का करें।","ఇది మార్గదర్శనం మాత్రమే. కార్యాలయంలో నిర్ధారించుకోండి."],
likely:["You likely qualify.","आप शायद पात्र हैं।","మీరు అర్హులు కావచ్చు."],
carry:["Carry","साथ ले जाएँ","తీసుకెళ్లండి"],
where:["Apply at","आवेदन कहाँ करें","ఎక్కడ దరఖాస్తు"],
why:["Because","क्योंकि","ఎందుకంటే"],
share:["Send to family","परिवार को भेजें","కుటుంబానికి పంపండి"],
again:["Start over","फिर से शुरू करें","మళ్లీ మొదలుపెట్టండి"],
emerg:["If this is an emergency, call 108 now.","आपात स्थिति हो तो अभी 108 पर कॉल करें।","అత్యవసరమైతే వెంటనే 108కు కాల్ చేయండి."],
oos:["Haq Bol only guides on welfare schemes. For other help, visit your nearest Common Service Centre.","हक़ बोल केवल सरकारी योजनाओं में मदद करता है। दूसरी मदद के लिए नज़दीकी CSC जाएँ।","హక్ బోల్ ప్రభుత్వ పథకాల గురించి మాత్రమే చెబుతుంది. ఇతర సహాయానికి దగ్గరలోని CSC కి వెళ్లండి."],
novoice:["Voice replies are not available in this language on this phone. Text is shown instead.","इस फ़ोन में इस भाषा में आवाज़ वाला जवाब उपलब्ध नहीं है। जवाब लिखा हुआ दिखेगा।","ఈ ఫోన్‌లో ఈ భాషలో వాయిస్ సమాధానం లేదు. టెక్స్ట్ చూపిస్తాము."],
tagl:["Speak. Hear what you are owed.","बोलिए। जानिए आपका हक़।","మాట్లాడండి. మీ హక్కు తెలుసుకోండి."]
};
const Q={
age:{q:["How old are you?","आपकी उम्र कितनी है?","మీ వయస్సు ఎంత?"],o:[[30,"18–39"],[50,"40–59"],[65,"60–69"],[75,"70+"]]},
gender:{q:["Are you a woman or a man?","आप महिला हैं या पुरुष?","మీరు స్త్రీనా, పురుషుడా?"],o:[["f",["Woman","महिला","స్త్రీ"]],["m",["Man","पुरुष","పురుషుడు"]]]},
marital:{q:["What is your family situation?","आपकी पारिवारिक स्थिति क्या है?","మీ కుటుంబ పరిస్థితి ఏమిటి?"],o:[["widow",["Husband passed away","पति का निधन हो गया","భర్త చనిపోయారు"]],["married",["Married","विवाहित","వివాహితులు"]],["single",["Single","अविवाहित","అవివాహితులు"]]]},
job:{q:["What work do you do?","आप क्या काम करते हैं?","మీరు ఏ పని చేస్తారు?"],o:[["farmer",["Farmer","किसान","రైతు"]],["labour",["Daily-wage worker","दिहाड़ी मज़दूर","రోజు కూలీ"]],["other",["Other","अन्य","ఇతర"]]]},
land:{q:["Do you own farm land?","क्या आपके पास ज़मीन है?","మీకు భూమి ఉందా?"],o:[["yes",["Yes, I own land","हाँ, ज़मीन है","అవును, భూమి ఉంది"]],["no",["No land","ज़मीन नहीं है","భూమి లేదు"]]]},
ration:{q:["Do you have a ration card?","क्या आपके पास राशन कार्ड है?","మీకు రేషన్ కార్డు ఉందా?"],o:[["yes",["Yes","हाँ","అవును"]],["no",["No","नहीं","లేదు"]]]}
};
const D={aad:["Aadhaar card","आधार कार्ड","ఆధార్ కార్డు"],bank:["Bank passbook","बैंक पासबुक","బ్యాంకు పాస్‌బుక్"],age:["Age proof","उम्र का प्रमाण","వయస్సు రుజువు"],photo:["Photo","फ़ोटो","ఫోటో"],death:["Husband’s death certificate","पति का मृत्यु प्रमाणपत्र","భర్త మరణ ధ్రువపత్రం"],land:["Land papers","ज़मीन के कागज़","భూమి పత్రాలు"],ration:["Ration card","राशन कार्ड","రేషన్ కార్డు"],income:["Income certificate","आय प्रमाणपत्र","ఆదాయ ధ్రువపత్రం"],mob:["Mobile linked to Aadhaar","आधार से जुड़ा मोबाइल","ఆధార్‌కు లింకైన మొబైల్"]};
const W={csc:["Common Service Centre or Mee Seva","जन सेवा केंद्र (CSC)","కామన్ సర్వీస్ సెంటర్ / మీ సేవ"],gp:["Gram panchayat or mandal office","ग्राम पंचायत या मंडल कार्यालय","గ్రామ పంచాయతీ / మండల కార్యాలయం"],hosp:["Ayushman Mitra at a government hospital, or CSC","सरकारी अस्पताल में आयुष्मान मित्र, या CSC","ప్రభుత్వ ఆసుపత్రిలో ఆయుష్మాన్ మిత్ర, లేదా CSC"]};
const SC={
pen:{n:["Old-age pension","वृद्धावस्था पेंशन","వృద్ధాప్య పింఛను"],b:["A monthly pension paid into your bank account. The amount depends on your state.","हर महीने बैंक खाते में पेंशन। राशि राज्य के अनुसार अलग होती है।","ప్రతి నెలా బ్యాంకు ఖాతాలో పింఛను. మొత్తం రాష్ట్రాన్ని బట్టి మారుతుంది."],d:["aad","bank","age","photo"],w:"gp"},
wid:{n:["Widow pension","विधवा पेंशन","వితంతు పింఛను"],b:["A monthly widow pension paid into your bank account.","हर महीने बैंक खाते में विधवा पेंशन।","ప్రతి నెలా బ్యాంకు ఖాతాలో వితంతు పింఛను."],d:["aad","bank","death","photo"],w:"gp"},
jay:{n:"Ayushman Bharat (PM-JAY)",b:["Free hospital treatment up to ₹5 lakh per family per year.","परिवार को हर साल ₹5 लाख तक मुफ़्त अस्पताल इलाज।","కుటుంబానికి ఏటా ₹5 లక్షల వరకు ఉచిత ఆసుపత్రి చికిత్స."],d:["aad","ration","mob"],w:"hosp"},
ration:{n:["Ration card","राशन कार्ड","రేషన్ కార్డు"],b:["Subsidised rice and grains every month at the ration shop.","राशन दुकान से हर महीने सस्ता अनाज।","రేషన్ దుకాణంలో ప్రతి నెలా తక్కువ ధరకు బియ్యం, ధాన్యాలు."],d:["aad","income","photo"],w:"csc"},
eshram:{n:["e-Shram card","ई-श्रम कार्ड","ఇ-శ్రమ్ కార్డు"],b:["An e-Shram card with ₹2 lakh accident insurance for unorganised workers.","असंगठित मज़दूरों के लिए ई-श्रम कार्ड और ₹2 लाख का दुर्घटना बीमा।","అసంఘటిత కార్మికులకు ఇ-శ్రమ్ కార్డు, ₹2 లక్షల ప్రమాద బీమా."],d:["aad","bank","mob"],w:"csc"},
kisan:{n:"PM-KISAN",b:["₹6,000 a year in three instalments, straight to your bank account.","साल में ₹6,000, तीन किस्तों में सीधे बैंक खाते में।","ఏడాదికి ₹6,000, మూడు విడతల్లో నేరుగా బ్యాంకు ఖాతాకు."],d:["aad","bank","land"],w:"csc"},
nrega:{n:["Job card (MGNREGS)","जॉब कार्ड (मनरेगा)","జాబ్ కార్డు (ఉపాధి హామీ)"],b:["Up to 100 days of paid work a year near your village.","गाँव के पास साल में 100 दिन तक काम और मज़दूरी।","మీ గ్రామం దగ్గర ఏటా 100 రోజుల వరకు పని, కూలీ."],d:["aad","bank","photo"],w:"gp"},
ujj:{n:["PM Ujjwala gas connection","उज्ज्वला गैस कनेक्शन","ఉజ్వల గ్యాస్ కనెక్షన్"],b:["A free LPG gas connection for low-income women.","कम आय वाली महिलाओं को मुफ़्त गैस कनेक्शन।","తక్కువ ఆదాయ మహిళలకు ఉచిత గ్యాస్ కనెక్షన్."],d:["aad","ration","bank"],w:"csc"}
};
const SAMPLE=["I am 58, my husband passed away, and I have no land.","मेरी उम्र 58 साल है, मेरे पति का निधन हो गया, मेरे पास ज़मीन नहीं है।","నాకు 58 ఏళ్లు, నా భర్త చనిపోయారు, నాకు భూమి లేదు."];
