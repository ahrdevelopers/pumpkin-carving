(function (lib, img, cjs, ss) {

var p; // shortcut to reference prototypes
lib.webFontTxtFilters = {}; 
var rect; // used to reference frame bounds

// library properties:
lib.properties = {
	width: 800,
	height: 600,
	fps: 32,
	color: "#FFFFFF",
	opacity: 1.00,
	webfonts: {},
	manifest: [
		{src:"library/images/storage_atlas_.png", id:"storage_atlas_"},
		{src:"library/images/storage_atlas_2.png", id:"storage_atlas_2"},
		{src:"library/images/storage_atlas_3.png", id:"storage_atlas_3"},
		{src:"library/images/storage_atlas_4.png", id:"storage_atlas_4"},
		{src:"library/images/storage_atlas_5.png", id:"storage_atlas_5"},
		{src:"library/images/storage_atlas_6.png", id:"storage_atlas_6"},
		{src:"library/images/storage_atlas_7.png", id:"storage_atlas_7"},
		{src:"library/images/storage_atlas_8.png", id:"storage_atlas_8"},
		{src:"library/images/storage_atlas_9.png", id:"storage_atlas_9"},
		{src:"library/images/storage_atlas_10.png", id:"storage_atlas_10"},
		{src:"library/images/storage_atlas_11.png", id:"storage_atlas_11"},
		{src:"library/images/storage_atlas_12.png", id:"storage_atlas_12"},
		{src:"library/images/storage_atlas_13.png", id:"storage_atlas_13"},
		{src:"library/images/storage_atlas_14.png", id:"storage_atlas_14"},
		{src:"library/images/storage_atlas_15.png", id:"storage_atlas_15"},
		{src:"library/images/storage_atlas_16.png", id:"storage_atlas_16"},
		{src:"library/images/storage_atlas_17.png", id:"storage_atlas_17"},
		{src:"library/images/storage_atlas_18.png", id:"storage_atlas_18"},
		{src:"library/images/storage_atlas_19.png", id:"storage_atlas_19"},
		{src:"library/images/storage_atlas_20.png", id:"storage_atlas_20"},
		{src:"library/images/storage_atlas_21.png", id:"storage_atlas_21"},
		{src:"library/images/storage_atlas_22.png", id:"storage_atlas_22"},
		{src:"library/images/storage_atlas_23.png", id:"storage_atlas_23"},
		{src:"library/images/storage_atlas_24.png", id:"storage_atlas_24"},
		{src:"library/images/storage_atlas_25.png", id:"storage_atlas_25"},
		{src:"library/images/storage_atlas_26.png", id:"storage_atlas_26"},
		{src:"library/images/storage_atlas_27.png", id:"storage_atlas_27"},
		{src:"library/images/storage_atlas_28.png", id:"storage_atlas_28"},
		{src:"library/images/storage_atlas_29.png", id:"storage_atlas_29"},
		{src:"library/images/storage_atlas_30.png", id:"storage_atlas_30"},
		{src:"library/images/storage_atlas_31.png", id:"storage_atlas_31"},
		{src:"library/images/storage_atlas_32.png", id:"storage_atlas_32"},
		{src:"library/images/storage_atlas_33.png", id:"storage_atlas_33"},
		{src:"library/images/storage_atlas_34.png", id:"storage_atlas_34"}
	]
};



lib.ssMetadata = [
		{name:"storage_atlas_", frames: [[0,0,1200,600]]},
		{name:"storage_atlas_2", frames: [[0,0,1200,600]]},
		{name:"storage_atlas_3", frames: [[0,0,1200,600]]},
		{name:"storage_atlas_4", frames: [[0,0,1200,600]]},
		{name:"storage_atlas_5", frames: [[0,0,1200,600]]},
		{name:"storage_atlas_6", frames: [[0,0,1200,600]]},
		{name:"storage_atlas_7", frames: [[0,0,1200,600]]},
		{name:"storage_atlas_8", frames: [[0,0,600,600],[602,0,512,600]]},
		{name:"storage_atlas_9", frames: [[0,0,490,550]]},
		{name:"storage_atlas_10", frames: [[0,0,721,340],[0,342,1200,200]]},
		{name:"storage_atlas_11", frames: [[0,0,559,388]]},
		{name:"storage_atlas_12", frames: [[701,0,400,400],[0,0,699,250]]},
		{name:"storage_atlas_13", frames: [[688,0,500,300],[0,0,348,457],[350,0,336,449]]},
		{name:"storage_atlas_14", frames: [[764,0,316,407],[0,0,380,380],[382,0,380,380]]},
		{name:"storage_atlas_15", frames: [[782,0,340,350],[438,0,342,364],[0,0,436,286]]},
		{name:"storage_atlas_16", frames: [[281,0,380,260],[0,0,279,423],[281,262,316,307],[599,262,352,272],[663,0,366,253]]},
		{name:"storage_atlas_17", frames: [[0,0,681,134],[683,0,400,225],[0,136,400,225],[402,227,400,225],[0,363,400,225]]},
		{name:"storage_atlas_18", frames: [[0,0,400,225],[0,227,400,225],[402,0,400,225],[402,227,400,225]]},
		{name:"storage_atlas_19", frames: [[0,0,400,225],[402,0,375,232],[0,227,375,232],[779,0,375,232],[377,234,375,232],[754,234,375,232]]},
		{name:"storage_atlas_20", frames: [[377,0,375,232],[754,0,375,232],[377,234,375,232],[0,0,375,232],[0,234,375,232],[754,234,358,243]]},
		{name:"storage_atlas_21", frames: [[382,0,251,327],[0,226,280,280],[635,0,280,280],[635,282,280,280],[917,0,280,280],[917,282,280,280],[282,329,351,221],[0,0,380,224]]},
		{name:"storage_atlas_22", frames: [[464,208,200,300],[262,203,200,300],[0,275,226,225],[932,0,265,231],[615,0,315,206],[666,208,229,246],[897,233,224,230],[0,0,260,273],[262,0,351,201]]},
		{name:"storage_atlas_23", frames: [[0,0,221,228],[223,0,230,210],[274,212,230,210],[455,0,230,210],[506,212,230,210],[687,0,230,210],[919,0,230,210],[738,212,230,210],[970,212,230,210],[0,230,272,184]]},
		{name:"storage_atlas_24", frames: [[0,0,230,210],[0,212,230,210],[232,0,230,210],[232,212,230,210],[464,0,230,210],[464,212,230,210],[696,0,230,210],[928,0,230,210],[696,212,230,210],[928,212,230,210]]},
		{name:"storage_atlas_25", frames: [[0,0,230,210],[0,212,230,210],[232,0,230,210],[232,212,230,210],[464,0,230,210],[464,212,230,210],[696,0,230,210],[928,0,230,210],[696,212,230,210],[928,212,230,210]]},
		{name:"storage_atlas_26", frames: [[232,212,213,219],[689,212,212,218],[903,212,222,199],[447,212,240,194],[447,408,231,190],[903,413,291,151],[0,0,230,210],[232,0,230,210],[464,0,230,210],[696,0,230,210],[928,0,230,210],[0,212,230,210]]},
		{name:"storage_atlas_27", frames: [[699,0,231,190],[0,0,231,190],[233,0,231,190],[466,0,231,190],[0,192,348,126],[932,0,240,180],[932,182,240,180],[350,192,240,180],[0,320,240,180],[592,192,240,180],[834,364,240,180],[242,374,240,180],[484,374,240,180]]},
		{name:"storage_atlas_28", frames: [[0,0,240,180],[0,182,240,180],[0,364,240,180],[242,0,240,180],[242,182,240,180],[242,364,240,180],[484,0,240,180],[726,0,240,180],[484,182,240,180],[484,364,240,180],[726,182,240,180],[726,364,240,180]]},
		{name:"storage_atlas_29", frames: [[742,144,190,190],[242,182,217,195],[193,379,224,179],[419,379,181,213],[0,364,191,222],[986,336,190,190],[934,144,190,190],[602,336,190,190],[794,336,190,190],[484,0,296,142],[782,0,296,142],[0,0,240,180],[0,182,240,180],[242,0,240,180],[484,144,256,143]]},
		{name:"storage_atlas_30", frames: [[483,113,180,180],[0,0,190,190],[820,295,180,180],[1002,0,180,180],[1002,182,180,180],[1002,364,180,180],[0,192,220,160],[192,0,186,188],[287,190,194,178],[0,354,285,122],[0,478,306,111],[380,0,306,111],[287,370,328,102],[308,474,328,102],[638,295,180,180],[665,113,180,180]]},
		{name:"storage_atlas_31", frames: [[364,0,180,180],[182,0,180,180],[984,235,175,155],[838,235,144,189],[0,0,180,180],[984,392,171,154],[188,432,160,160],[350,432,160,160],[512,432,160,160],[341,207,200,141],[341,350,340,80],[0,182,187,171],[0,355,186,159],[932,0,224,126],[543,235,293,94],[546,0,158,205],[683,426,156,166],[706,132,285,101],[706,0,224,130],[189,182,150,199]]},
		{name:"storage_atlas_32", frames: [[648,476,120,120],[947,275,120,120],[825,397,120,120],[1069,275,120,120],[1069,397,120,120],[392,236,127,127],[660,256,111,146],[526,476,120,120],[0,397,150,150],[152,397,150,150],[189,84,150,150],[341,84,150,150],[493,52,150,150],[645,52,280,80],[0,0,160,160],[304,451,220,80],[240,236,150,142],[773,256,50,297],[0,162,187,132],[645,134,180,120],[825,275,120,120],[827,134,276,77],[304,380,276,69],[162,0,305,82],[582,256,76,218],[961,0,174,116],[0,296,238,99],[469,0,490,50],[947,397,120,120],[0,549,490,30],[827,213,320,60]]},
		{name:"storage_atlas_33", frames: [[366,0,120,120],[244,122,120,120],[122,244,120,120],[832,475,65,97],[719,0,116,116],[366,122,116,116],[244,244,116,116],[122,484,116,116],[122,366,116,116],[0,366,120,120],[0,122,120,120],[0,244,120,120],[122,122,120,120],[122,0,120,120],[244,0,120,120],[0,0,120,120],[0,488,113,98],[837,0,126,106],[488,62,150,84],[965,0,216,60],[292,362,80,124],[965,62,180,60],[484,148,180,60],[484,210,180,60],[666,118,180,60],[666,180,180,60],[666,242,180,60],[384,566,220,30],[848,124,286,37],[1090,265,82,106],[616,388,91,86],[832,379,69,94],[709,388,100,73],[1052,163,99,100],[985,379,40,147],[240,366,50,210],[292,488,90,110],[729,535,76,62],[1089,459,76,62],[488,0,229,60],[1089,523,76,62],[626,476,101,70],[729,463,101,70],[818,307,101,70],[921,307,101,70],[1027,373,70,84],[1099,373,60,80],[1027,459,60,80],[899,475,70,84],[903,379,80,80],[848,163,100,100],[848,265,240,40],[362,272,240,40],[362,314,240,40],[374,356,240,40],[374,398,240,40],[374,440,240,40],[384,482,240,40],[384,524,240,40],[604,304,200,40],[616,346,200,40],[950,163,100,100]]},
		{name:"storage_atlas_34", frames: [[498,314,14,59],[452,356,16,32],[200,326,16,33],[317,182,24,21],[126,359,21,27],[0,64,70,65],[150,55,70,65],[78,55,70,65],[398,0,70,65],[326,0,70,65],[254,0,70,65],[314,67,90,50],[222,67,90,50],[171,122,7,33],[373,285,23,56],[348,285,23,56],[323,285,23,56],[125,301,23,56],[100,301,23,56],[75,301,23,56],[50,301,23,56],[25,301,23,56],[448,298,23,56],[423,298,23,56],[398,285,23,56],[473,314,23,56],[218,318,23,56],[150,326,23,56],[175,326,23,56],[243,334,23,56],[268,334,23,56],[0,343,23,56],[298,285,23,56],[0,285,23,56],[273,276,23,56],[248,276,23,56],[193,268,23,56],[168,268,23,56],[293,343,23,56],[343,343,23,56],[368,343,23,56],[393,343,23,56],[318,343,23,56],[223,260,23,56],[475,256,23,56],[181,122,23,56],[72,122,97,37],[0,193,48,48],[457,206,48,48],[126,259,40,40],[181,182,82,31],[470,0,40,55],[223,215,40,43],[206,122,10,11],[0,131,57,60],[101,359,23,38],[68,359,31,31],[265,182,50,50],[93,217,40,40],[135,217,40,40],[265,234,40,40],[0,243,40,40],[307,243,40,40],[349,243,40,40],[391,243,40,40],[433,256,40,40],[42,259,40,40],[84,259,40,40],[222,119,68,61],[317,206,68,35],[362,153,66,51],[387,206,68,35],[430,153,66,51],[292,119,68,61],[181,215,40,51],[418,356,32,40],[470,375,40,11],[59,161,59,54],[0,0,76,62],[120,161,59,54],[50,217,41,40],[25,359,41,28],[362,119,41,31],[78,0,86,53],[166,0,86,53],[406,67,50,84],[458,67,50,84]]}
];


lib.webfontAvailable = function(family) { 
	lib.properties.webfonts[family] = true;
	var txtFilters = lib.webFontTxtFilters && lib.webFontTxtFilters[family] || [];
	for(var f = 0; f < txtFilters.length; ++f) {
		txtFilters[f].updateCache();
	}
};
// symbols:



(lib.again_1_img = function() {
	this.spriteSheet = ss["storage_atlas_29"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.animation_for_pointer_1_img = function() {
	this.spriteSheet = ss["storage_atlas_30"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.background_1_img = function() {
	this.spriteSheet = ss["storage_atlas_4"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.background_2_img = function() {
	this.spriteSheet = ss["storage_atlas_3"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.background_3_img = function() {
	this.spriteSheet = ss["storage_atlas_2"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.background_4_img = function() {
	this.spriteSheet = ss["storage_atlas_"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.background_5_img = function() {
	this.spriteSheet = ss["storage_atlas_7"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.banner_1_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.banner_2_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.banner_play_1_img = function() {
	this.spriteSheet = ss["storage_atlas_33"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.banner_play_2_img = function() {
	this.spriteSheet = ss["storage_atlas_33"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.bg_large_buttons_img = function() {
	this.spriteSheet = ss["storage_atlas_30"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.bg_small_buttons_img = function() {
	this.spriteSheet = ss["storage_atlas_33"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.bg_title_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.bottom1_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.bottom2_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.bottom3_img = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.bottom4_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.bottom5_img = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.bottom6_img = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.candle2_img = function() {
	this.spriteSheet = ss["storage_atlas_33"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.category_1_img = function() {
	this.spriteSheet = ss["storage_atlas_33"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.category_2_img = function() {
	this.spriteSheet = ss["storage_atlas_33"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.category_3_img = function() {
	this.spriteSheet = ss["storage_atlas_33"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.category_4_img = function() {
	this.spriteSheet = ss["storage_atlas_33"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.category_5_img = function() {
	this.spriteSheet = ss["storage_atlas_33"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.check_1_img = function() {
	this.spriteSheet = ss["storage_atlas_33"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.check_2_img = function() {
	this.spriteSheet = ss["storage_atlas_33"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.check_3_img = function() {
	this.spriteSheet = ss["storage_atlas_33"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.check_4_img = function() {
	this.spriteSheet = ss["storage_atlas_33"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.check_5_img = function() {
	this.spriteSheet = ss["storage_atlas_33"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.check_6_img = function() {
	this.spriteSheet = ss["storage_atlas_33"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.check_7_img = function() {
	this.spriteSheet = ss["storage_atlas_32"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.copyright_img = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.corner_filters_img = function() {
	this.spriteSheet = ss["storage_atlas_31"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.credits_1_img = function() {
	this.spriteSheet = ss["storage_atlas_33"];
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.curtain_1_img = function() {
	this.spriteSheet = ss["storage_atlas_5"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.curtain_2_img = function() {
	this.spriteSheet = ss["storage_atlas_6"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.curtain_3_img = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.earring1_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.earring2_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.earring3_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.earring4_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.earring5_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.explosion_0_1_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.explosion_1_1_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.explosion_2_1_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.explosion_3_1_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.explosion_4_1_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.explosion_5_1_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.facebook_img = function() {
	this.spriteSheet = ss["storage_atlas_31"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.filters_bg_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.filters_exit_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.filters_open_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.fitil_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.flame1_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.flame2_1_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.flame2_2_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.flame2_3_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(17);
}).prototype = p = new cjs.Sprite();



(lib.flame2_4_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(18);
}).prototype = p = new cjs.Sprite();



(lib.flame2_5_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(19);
}).prototype = p = new cjs.Sprite();



(lib.flame2_6_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(20);
}).prototype = p = new cjs.Sprite();



(lib.flame2_7_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(21);
}).prototype = p = new cjs.Sprite();



(lib.flame2_8_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(22);
}).prototype = p = new cjs.Sprite();



(lib.flame2_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(23);
}).prototype = p = new cjs.Sprite();



(lib.flame3_1_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(24);
}).prototype = p = new cjs.Sprite();



(lib.flame3_2_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(25);
}).prototype = p = new cjs.Sprite();



(lib.flame3_3_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(26);
}).prototype = p = new cjs.Sprite();



(lib.flame3_4_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(27);
}).prototype = p = new cjs.Sprite();



(lib.flame3_5_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(28);
}).prototype = p = new cjs.Sprite();



(lib.flame3_6_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(29);
}).prototype = p = new cjs.Sprite();



(lib.flame3_7_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(30);
}).prototype = p = new cjs.Sprite();



(lib.flame3_8_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(31);
}).prototype = p = new cjs.Sprite();



(lib.flame3_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(32);
}).prototype = p = new cjs.Sprite();



(lib.flame4_1_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(33);
}).prototype = p = new cjs.Sprite();



(lib.flame4_2_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(34);
}).prototype = p = new cjs.Sprite();



(lib.flame4_3_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(35);
}).prototype = p = new cjs.Sprite();



(lib.flame4_4_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(36);
}).prototype = p = new cjs.Sprite();



(lib.flame4_5_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(37);
}).prototype = p = new cjs.Sprite();



(lib.flame4_6_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(38);
}).prototype = p = new cjs.Sprite();



(lib.flame4_7_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(39);
}).prototype = p = new cjs.Sprite();



(lib.flame4_8_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(40);
}).prototype = p = new cjs.Sprite();



(lib.flame4_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(41);
}).prototype = p = new cjs.Sprite();



(lib.flame5_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(42);
}).prototype = p = new cjs.Sprite();



(lib.flame6_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(43);
}).prototype = p = new cjs.Sprite();



(lib.flame7_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(44);
}).prototype = p = new cjs.Sprite();



(lib.flame8_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(45);
}).prototype = p = new cjs.Sprite();



(lib.free_games_1_img = function() {
	this.spriteSheet = ss["storage_atlas_32"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.free_games_2_img = function() {
	this.spriteSheet = ss["storage_atlas_32"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.fringe0_img = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.fringle1_img = function() {
	this.spriteSheet = ss["storage_atlas_31"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.fringle2_img = function() {
	this.spriteSheet = ss["storage_atlas_33"];
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.fringle3_img = function() {
	this.spriteSheet = ss["storage_atlas_31"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.fringle4_img = function() {
	this.spriteSheet = ss["storage_atlas_33"];
	this.gotoAndStop(17);
}).prototype = p = new cjs.Sprite();



(lib.full_screen_1_img = function() {
	this.spriteSheet = ss["storage_atlas_32"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.full_screen_2_img = function() {
	this.spriteSheet = ss["storage_atlas_32"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.glasses1_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(46);
}).prototype = p = new cjs.Sprite();



(lib.gravity_explosion_1_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(47);
}).prototype = p = new cjs.Sprite();



(lib.gravity_explosion_2_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(48);
}).prototype = p = new cjs.Sprite();



(lib.hair1_img = function() {
	this.spriteSheet = ss["storage_atlas_32"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.hair2_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.hair3_img = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.hair4_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.hairstyle_1_img = function() {
	this.spriteSheet = ss["storage_atlas_30"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.hairstyle_2_img = function() {
	this.spriteSheet = ss["storage_atlas_30"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.hairstyle_3_img = function() {
	this.spriteSheet = ss["storage_atlas_30"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.hairstyle_4_img = function() {
	this.spriteSheet = ss["storage_atlas_30"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.hairstyle_5_img = function() {
	this.spriteSheet = ss["storage_atlas_31"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.hanger_img = function() {
	this.spriteSheet = ss["storage_atlas_33"];
	this.gotoAndStop(18);
}).prototype = p = new cjs.Sprite();



(lib.hat1_img = function() {
	this.spriteSheet = ss["storage_atlas_31"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.hat2_img = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.hat3_img = function() {
	this.spriteSheet = ss["storage_atlas_29"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.hat4_img = function() {
	this.spriteSheet = ss["storage_atlas_29"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.hat5_img = function() {
	this.spriteSheet = ss["storage_atlas_29"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.hat6_img = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.hat7_img = function() {
	this.spriteSheet = ss["storage_atlas_29"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.head0_img = function() {
	this.spriteSheet = ss["storage_atlas_32"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.head1_img = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.head2_img = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.head3_img = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.head4_img = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.hero_dressup_body_img = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.hero_hand1_img = function() {
	this.spriteSheet = ss["storage_atlas_33"];
	this.gotoAndStop(19);
}).prototype = p = new cjs.Sprite();



(lib.hero_hand2_img = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.hero_img = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.hint_1_img = function() {
	this.spriteSheet = ss["storage_atlas_30"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.hint_2_img = function() {
	this.spriteSheet = ss["storage_atlas_33"];
	this.gotoAndStop(20);
}).prototype = p = new cjs.Sprite();



(lib.hint_filter_arrow_img = function() {
	this.spriteSheet = ss["storage_atlas_32"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.hint_filter_de_img = function() {
	this.spriteSheet = ss["storage_atlas_33"];
	this.gotoAndStop(21);
}).prototype = p = new cjs.Sprite();



(lib.hint_filter_en_img = function() {
	this.spriteSheet = ss["storage_atlas_33"];
	this.gotoAndStop(22);
}).prototype = p = new cjs.Sprite();



(lib.hint_filter_es_img = function() {
	this.spriteSheet = ss["storage_atlas_33"];
	this.gotoAndStop(23);
}).prototype = p = new cjs.Sprite();



(lib.hint_filter_fr_img = function() {
	this.spriteSheet = ss["storage_atlas_33"];
	this.gotoAndStop(24);
}).prototype = p = new cjs.Sprite();



(lib.hint_filter_pt_img = function() {
	this.spriteSheet = ss["storage_atlas_33"];
	this.gotoAndStop(25);
}).prototype = p = new cjs.Sprite();



(lib.hint_filter_ru_img = function() {
	this.spriteSheet = ss["storage_atlas_33"];
	this.gotoAndStop(26);
}).prototype = p = new cjs.Sprite();



(lib.icon1_img = function() {
	this.spriteSheet = ss["storage_atlas_32"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.icon2_img = function() {
	this.spriteSheet = ss["storage_atlas_32"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.icon3_img = function() {
	this.spriteSheet = ss["storage_atlas_32"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.icon4_img = function() {
	this.spriteSheet = ss["storage_atlas_32"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.icon5_img = function() {
	this.spriteSheet = ss["storage_atlas_32"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.indicator_1_img = function() {
	this.spriteSheet = ss["storage_atlas_32"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.indicator_2_img = function() {
	this.spriteSheet = ss["storage_atlas_33"];
	this.gotoAndStop(27);
}).prototype = p = new cjs.Sprite();



(lib.indicator_part_4_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(49);
}).prototype = p = new cjs.Sprite();



(lib.instruction_1_img = function() {
	this.spriteSheet = ss["storage_atlas_29"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.knife_img = function() {
	this.spriteSheet = ss["storage_atlas_33"];
	this.gotoAndStop(28);
}).prototype = p = new cjs.Sprite();



(lib.l1_img = function() {
	this.spriteSheet = ss["storage_atlas_31"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.l2_img = function() {
	this.spriteSheet = ss["storage_atlas_31"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.l3_img = function() {
	this.spriteSheet = ss["storage_atlas_31"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.l4_img = function() {
	this.spriteSheet = ss["storage_atlas_32"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.leaf1_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.leaf2_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.leaf3_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.leaf4_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.lighter_img = function() {
	this.spriteSheet = ss["storage_atlas_31"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.location_0_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.location_1_1_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.location_1_2_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.location_1_3_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.location_1_4_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.logo_1_img = function() {
	this.spriteSheet = ss["storage_atlas_32"];
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.logotype_img = function() {
	this.spriteSheet = ss["storage_atlas_31"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.lower_shadow_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.mak1_img = function() {
	this.spriteSheet = ss["storage_atlas_33"];
	this.gotoAndStop(29);
}).prototype = p = new cjs.Sprite();



(lib.mak2_img = function() {
	this.spriteSheet = ss["storage_atlas_33"];
	this.gotoAndStop(30);
}).prototype = p = new cjs.Sprite();



(lib.mak3_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(50);
}).prototype = p = new cjs.Sprite();



(lib.more_games_10_img = function() {
	this.spriteSheet = ss["storage_atlas_30"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.more_games_11_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(51);
}).prototype = p = new cjs.Sprite();



(lib.more_games_12_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(52);
}).prototype = p = new cjs.Sprite();



(lib.more_games_13_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(53);
}).prototype = p = new cjs.Sprite();



(lib.more_games_14_img = function() {
	this.spriteSheet = ss["storage_atlas_33"];
	this.gotoAndStop(31);
}).prototype = p = new cjs.Sprite();



(lib.more_games_15_img = function() {
	this.spriteSheet = ss["storage_atlas_33"];
	this.gotoAndStop(32);
}).prototype = p = new cjs.Sprite();



(lib.more_games_16_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(54);
}).prototype = p = new cjs.Sprite();



(lib.more_games_17_img = function() {
	this.spriteSheet = ss["storage_atlas_33"];
	this.gotoAndStop(33);
}).prototype = p = new cjs.Sprite();



(lib.more_games_18_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(55);
}).prototype = p = new cjs.Sprite();



(lib.more_games_19_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(56);
}).prototype = p = new cjs.Sprite();



(lib.more_games_1_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(57);
}).prototype = p = new cjs.Sprite();



(lib.more_games_2_img = function() {
	this.spriteSheet = ss["storage_atlas_33"];
	this.gotoAndStop(34);
}).prototype = p = new cjs.Sprite();



(lib.more_games_3_img = function() {
	this.spriteSheet = ss["storage_atlas_32"];
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.more_games_4_img = function() {
	this.spriteSheet = ss["storage_atlas_33"];
	this.gotoAndStop(35);
}).prototype = p = new cjs.Sprite();



(lib.more_games_5_img = function() {
	this.spriteSheet = ss["storage_atlas_32"];
	this.gotoAndStop(17);
}).prototype = p = new cjs.Sprite();



(lib.more_games_6_img = function() {
	this.spriteSheet = ss["storage_atlas_30"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.more_games_7_img = function() {
	this.spriteSheet = ss["storage_atlas_31"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.more_games_8_img = function() {
	this.spriteSheet = ss["storage_atlas_32"];
	this.gotoAndStop(18);
}).prototype = p = new cjs.Sprite();



(lib.more_games_9_img = function() {
	this.spriteSheet = ss["storage_atlas_31"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.nav_2_img = function() {
	this.spriteSheet = ss["storage_atlas_33"];
	this.gotoAndStop(36);
}).prototype = p = new cjs.Sprite();



(lib.nav_img = function() {
	this.spriteSheet = ss["storage_atlas_32"];
	this.gotoAndStop(19);
}).prototype = p = new cjs.Sprite();



(lib.next_1_img = function() {
	this.spriteSheet = ss["storage_atlas_29"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_0_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(58);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_1_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(59);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_2_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(60);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_3_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(61);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_4_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(62);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_5_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(63);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_6_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(64);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_7_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(65);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_8_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(66);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_9_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(67);
}).prototype = p = new cjs.Sprite();



(lib.photo_1_img = function() {
	this.spriteSheet = ss["storage_atlas_29"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.plate_img = function() {
	this.spriteSheet = ss["storage_atlas_31"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.play_1_img = function() {
	this.spriteSheet = ss["storage_atlas_29"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.pointer_img = function() {
	this.spriteSheet = ss["storage_atlas_32"];
	this.gotoAndStop(20);
}).prototype = p = new cjs.Sprite();



(lib.pumpkin1_part10_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(68);
}).prototype = p = new cjs.Sprite();



(lib.pumpkin1_part1_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.pumpkin1_part2_img = function() {
	this.spriteSheet = ss["storage_atlas_29"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.pumpkin1_part3_img = function() {
	this.spriteSheet = ss["storage_atlas_30"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.pumpkin1_part4_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(69);
}).prototype = p = new cjs.Sprite();



(lib.pumpkin1_part5_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(70);
}).prototype = p = new cjs.Sprite();



(lib.pumpkin1_part6_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(71);
}).prototype = p = new cjs.Sprite();



(lib.pumpkin1_part7_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(72);
}).prototype = p = new cjs.Sprite();



(lib.pumpkin1_part8_img = function() {
	this.spriteSheet = ss["storage_atlas_29"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.pumpkin1_part9_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(73);
}).prototype = p = new cjs.Sprite();



(lib.pumpkin2_part10_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(74);
}).prototype = p = new cjs.Sprite();



(lib.pumpkin2_part11_img = function() {
	this.spriteSheet = ss["storage_atlas_32"];
	this.gotoAndStop(21);
}).prototype = p = new cjs.Sprite();



(lib.pumpkin2_part12_img = function() {
	this.spriteSheet = ss["storage_atlas_33"];
	this.gotoAndStop(37);
}).prototype = p = new cjs.Sprite();



(lib.pumpkin2_part13_img = function() {
	this.spriteSheet = ss["storage_atlas_33"];
	this.gotoAndStop(38);
}).prototype = p = new cjs.Sprite();



(lib.pumpkin2_part1_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.pumpkin2_part2_img = function() {
	this.spriteSheet = ss["storage_atlas_32"];
	this.gotoAndStop(22);
}).prototype = p = new cjs.Sprite();



(lib.pumpkin2_part3_img = function() {
	this.spriteSheet = ss["storage_atlas_33"];
	this.gotoAndStop(39);
}).prototype = p = new cjs.Sprite();



(lib.pumpkin2_part4_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(75);
}).prototype = p = new cjs.Sprite();



(lib.pumpkin2_part5_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(76);
}).prototype = p = new cjs.Sprite();



(lib.pumpkin2_part6_img = function() {
	this.spriteSheet = ss["storage_atlas_33"];
	this.gotoAndStop(40);
}).prototype = p = new cjs.Sprite();



(lib.pumpkin2_part7_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(77);
}).prototype = p = new cjs.Sprite();



(lib.pumpkin2_part8_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(78);
}).prototype = p = new cjs.Sprite();



(lib.pumpkin2_part9_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(79);
}).prototype = p = new cjs.Sprite();



(lib.pumpkin3_part10_img = function() {
	this.spriteSheet = ss["storage_atlas_30"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.pumpkin3_part11_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(80);
}).prototype = p = new cjs.Sprite();



(lib.pumpkin3_part12_img = function() {
	this.spriteSheet = ss["storage_atlas_33"];
	this.gotoAndStop(41);
}).prototype = p = new cjs.Sprite();



(lib.pumpkin3_part13_img = function() {
	this.spriteSheet = ss["storage_atlas_33"];
	this.gotoAndStop(42);
}).prototype = p = new cjs.Sprite();



(lib.pumpkin3_part1_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.pumpkin3_part2_img = function() {
	this.spriteSheet = ss["storage_atlas_31"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.pumpkin3_part3_img = function() {
	this.spriteSheet = ss["storage_atlas_30"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.pumpkin3_part4_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(81);
}).prototype = p = new cjs.Sprite();



(lib.pumpkin3_part5_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(82);
}).prototype = p = new cjs.Sprite();



(lib.pumpkin3_part6_img = function() {
	this.spriteSheet = ss["storage_atlas_33"];
	this.gotoAndStop(43);
}).prototype = p = new cjs.Sprite();



(lib.pumpkin3_part7_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(83);
}).prototype = p = new cjs.Sprite();



(lib.pumpkin3_part8_img = function() {
	this.spriteSheet = ss["storage_atlas_33"];
	this.gotoAndStop(44);
}).prototype = p = new cjs.Sprite();



(lib.pumpkin3_part9_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(84);
}).prototype = p = new cjs.Sprite();



(lib.pumpkin4_part10_img = function() {
	this.spriteSheet = ss["storage_atlas_33"];
	this.gotoAndStop(45);
}).prototype = p = new cjs.Sprite();



(lib.pumpkin4_part1_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.pumpkin4_part2_img = function() {
	this.spriteSheet = ss["storage_atlas_32"];
	this.gotoAndStop(23);
}).prototype = p = new cjs.Sprite();



(lib.pumpkin4_part3_img = function() {
	this.spriteSheet = ss["storage_atlas_30"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.pumpkin4_part4_img = function() {
	this.spriteSheet = ss["storage_atlas_33"];
	this.gotoAndStop(46);
}).prototype = p = new cjs.Sprite();



(lib.pumpkin4_part5_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(85);
}).prototype = p = new cjs.Sprite();



(lib.pumpkin4_part6_img = function() {
	this.spriteSheet = ss["storage_atlas_33"];
	this.gotoAndStop(47);
}).prototype = p = new cjs.Sprite();



(lib.pumpkin4_part7_img = function() {
	this.spriteSheet = ss["storage_atlas_34"];
	this.gotoAndStop(86);
}).prototype = p = new cjs.Sprite();



(lib.pumpkin4_part8_img = function() {
	this.spriteSheet = ss["storage_atlas_30"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.pumpkin4_part9_img = function() {
	this.spriteSheet = ss["storage_atlas_33"];
	this.gotoAndStop(48);
}).prototype = p = new cjs.Sprite();



(lib.pumpkin_back_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.pumpkin_decor_back1_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.pumpkin_decor_back2_img = function() {
	this.spriteSheet = ss["storage_atlas_32"];
	this.gotoAndStop(24);
}).prototype = p = new cjs.Sprite();



(lib.pumpkin_decor_back3_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.pumpkin_decor_back4_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.pumpkin_decor_back5_img = function() {
	this.spriteSheet = ss["storage_atlas_31"];
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.pumpkin_decor_back6_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.pumpkin_decor_back7_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.pumpkin_decor_front1_img = function() {
	this.spriteSheet = ss["storage_atlas_31"];
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.pumpkin_decor_front2_img = function() {
	this.spriteSheet = ss["storage_atlas_32"];
	this.gotoAndStop(25);
}).prototype = p = new cjs.Sprite();



(lib.pumpkin_decor_front3_img = function() {
	this.spriteSheet = ss["storage_atlas_32"];
	this.gotoAndStop(26);
}).prototype = p = new cjs.Sprite();



(lib.pumpkin_decor_front4_img = function() {
	this.spriteSheet = ss["storage_atlas_31"];
	this.gotoAndStop(17);
}).prototype = p = new cjs.Sprite();



(lib.pumpkin_decor_front5_img = function() {
	this.spriteSheet = ss["storage_atlas_31"];
	this.gotoAndStop(18);
}).prototype = p = new cjs.Sprite();



(lib.pumpkin_decor_front6_img = function() {
	this.spriteSheet = ss["storage_atlas_31"];
	this.gotoAndStop(19);
}).prototype = p = new cjs.Sprite();



(lib.pumpkin_front_part1_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.pumpkin_front_part2_img = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.pumpkin_light1_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.pumpkin_light2_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.pumpkin_light3_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.pumpkin_light4_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.radio_button_0_img = function() {
	this.spriteSheet = ss["storage_atlas_30"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.radio_button_1_img = function() {
	this.spriteSheet = ss["storage_atlas_30"];
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.redirect_0_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.redirect_1_img = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.redirect_2_img = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.remove_1_img = function() {
	this.spriteSheet = ss["storage_atlas_33"];
	this.gotoAndStop(49);
}).prototype = p = new cjs.Sprite();



(lib.room_deco1_img = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_0_img = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_10_img = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_11_img = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_12_img = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_13_img = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_14_img = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_15_img = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_16_img = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_17_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_18_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_19_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_1_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_20_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_21_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_22_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_23_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_24_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_25_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_26_img = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_27_img = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_28_img = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_29_img = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_2_img = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_30_img = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_31_img = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_32_img = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_33_img = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_3_img = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_4_img = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_5_img = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_6_img = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_7_img = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_8_img = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_9_img = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_0_img = function() {
	this.spriteSheet = ss["storage_atlas_28"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_10_img = function() {
	this.spriteSheet = ss["storage_atlas_28"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_11_img = function() {
	this.spriteSheet = ss["storage_atlas_28"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_12_img = function() {
	this.spriteSheet = ss["storage_atlas_28"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_13_img = function() {
	this.spriteSheet = ss["storage_atlas_28"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_14_img = function() {
	this.spriteSheet = ss["storage_atlas_28"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_15_img = function() {
	this.spriteSheet = ss["storage_atlas_28"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_16_img = function() {
	this.spriteSheet = ss["storage_atlas_28"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_17_img = function() {
	this.spriteSheet = ss["storage_atlas_28"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_18_img = function() {
	this.spriteSheet = ss["storage_atlas_28"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_19_img = function() {
	this.spriteSheet = ss["storage_atlas_28"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_1_img = function() {
	this.spriteSheet = ss["storage_atlas_28"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_20_img = function() {
	this.spriteSheet = ss["storage_atlas_29"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_21_img = function() {
	this.spriteSheet = ss["storage_atlas_29"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_22_img = function() {
	this.spriteSheet = ss["storage_atlas_29"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_2_img = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_3_img = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_4_img = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_5_img = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_6_img = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_7_img = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_8_img = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_9_img = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.shelf_img = function() {
	this.spriteSheet = ss["storage_atlas_32"];
	this.gotoAndStop(27);
}).prototype = p = new cjs.Sprite();



(lib.sound_1_img = function() {
	this.spriteSheet = ss["storage_atlas_32"];
	this.gotoAndStop(28);
}).prototype = p = new cjs.Sprite();



(lib.sound_2_img = function() {
	this.spriteSheet = ss["storage_atlas_33"];
	this.gotoAndStop(50);
}).prototype = p = new cjs.Sprite();



(lib.spoon_img = function() {
	this.spriteSheet = ss["storage_atlas_29"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.stick_img = function() {
	this.spriteSheet = ss["storage_atlas_32"];
	this.gotoAndStop(29);
}).prototype = p = new cjs.Sprite();



(lib.table_1_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.table_2_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.title_de_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.title_en_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.title_es_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_0_en_img = function() {
	this.spriteSheet = ss["storage_atlas_33"];
	this.gotoAndStop(51);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_0_ru_img = function() {
	this.spriteSheet = ss["storage_atlas_33"];
	this.gotoAndStop(52);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_1_en_img = function() {
	this.spriteSheet = ss["storage_atlas_33"];
	this.gotoAndStop(53);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_1_ru_img = function() {
	this.spriteSheet = ss["storage_atlas_33"];
	this.gotoAndStop(54);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_2_en_img = function() {
	this.spriteSheet = ss["storage_atlas_33"];
	this.gotoAndStop(55);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_2_ru_img = function() {
	this.spriteSheet = ss["storage_atlas_33"];
	this.gotoAndStop(56);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_3_en_img = function() {
	this.spriteSheet = ss["storage_atlas_33"];
	this.gotoAndStop(57);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_3_ru_img = function() {
	this.spriteSheet = ss["storage_atlas_33"];
	this.gotoAndStop(58);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_en_img = function() {
	this.spriteSheet = ss["storage_atlas_33"];
	this.gotoAndStop(59);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_ru_img = function() {
	this.spriteSheet = ss["storage_atlas_33"];
	this.gotoAndStop(60);
}).prototype = p = new cjs.Sprite();



(lib.title_fr_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.title_ja_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.title_pt_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.title_redirect_img = function() {
	this.spriteSheet = ss["storage_atlas_32"];
	this.gotoAndStop(30);
}).prototype = p = new cjs.Sprite();



(lib.title_ru_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.title_tr_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.top1_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.top2_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.top3_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.top4_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.top5_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.top6_back_img = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.top6_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.track_move_img = function() {
	this.spriteSheet = ss["storage_atlas_33"];
	this.gotoAndStop(61);
}).prototype = p = new cjs.Sprite();



(lib.wardrobe_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.title_redirect_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.title_redirect_img();
	this.instance.setTransform(-160,-30);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-160,-30,320,60);
p.frameBounds = [rect];


(lib.redirect_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.redirect_2_img();
	this.instance.setTransform(-190,-190);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-190,-190,380,380);
p.frameBounds = [rect];


(lib.redirect_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.redirect_1_img();
	this.instance.setTransform(-190,-190);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-190,-190,380,380);
p.frameBounds = [rect];


(lib.redirect_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.redirect_0_img();
	this.instance.setTransform(-200,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-200,400,400);
p.frameBounds = [rect];


(lib.redirect_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.498)").s().p("EhdvAu3MAAAhdtMC7fAAAMAAABdtg");
	this.shape.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.preloader_18_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#F77EBB").s().p("AiVAAICVhiICWBiIiWBjg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// graph
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F82991").s().p("AkqAAIEqjGIErDGIkrDHg");

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30,-20,60,40);
p.frameBounds = [rect];


(lib.preloader_15_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["rgba(255,255,255,0)","#FFFFFF"],[0,1],5.8,10.1,-7.6,-13.1).s().p("AhHCHQhAgCgYgqQgXgoAdg2QAeg5BEgmQBAgmA/ACQBAACAYApQAXApgeA2QgdA4hCAnQg+Akg9AAIgGAAg");
	this.shape.setTransform(-54,-91.1,1.97,1.97);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.lf(["rgba(255,255,255,0)","#FFFFFF"],[0,1],-2.2,5.9,3,-7.9).s().p("AgUA7QglgHgUgVQgUgVAKgXQAJgZAggMQAhgOAjAHQAlAFAUAVQATAWgJAWQgKAZggAMQgXAKgYAAQgKAAgKgBg");
	this.shape_1.setTransform(0.2,-117.4,1.97,1.97);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// graph
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.lf(["#FFFFFF","rgba(255,255,255,0)"],[0,0.976],-0.8,-102.7,-0.7,33.2).s().p("AmUFDQioiGABi9QgBi9CoiGQCoiGDsAAQDtAACoCGQCnCGAAC9QAAC9inCGQioCGjtABQjsgBioiGg");
	this.shape_2.setTransform(0.5,-47.8,1.97,1.97);

	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(1));

	// graph
	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.lf(["rgba(152,172,255,0)","#BFC2FF"],[0,1],0.5,4.5,0.5,38.5).s().p("Am5B1QivitgIjzQALC0CsB/QC3CKECAAQEDAAC4iKQCph/ANiyQgJDyitCsQi4C3kDAAQkCAAi3i3g");
	this.shape_3.setTransform(0,64.1,1.97,1.97);

	this.timeline.addTween(cjs.Tween.get(this.shape_3).wait(1));

	// graph
	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.rf(["rgba(255,145,175,0)","#E023A0","rgba(205,24,144,0)"],[0,0.667,1],17,-23,0,17,-23,112.1).s().p("An1H2QjQjQAAkmQAAklDQjQQDQjQElAAQEmAADQDQQDQDQAAElQAAEmjQDQQjQDQkmAAQklAAjQjQg");
	this.shape_4.setTransform(0,0,1.97,1.97);

	this.timeline.addTween(cjs.Tween.get(this.shape_4).wait(1));

	// graph
	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.lf(["#F252BC","#F87BCE"],[0,1],0,63,0,-69).s().p("An1H2QjQjQAAkmQAAklDQjQQDQjQElAAQEmAADQDQQDQDQAAElQAAEmjQDQQjQDQkmAAQklAAjQjQg");
	this.shape_5.setTransform(0,0,1.97,1.97);

	this.timeline.addTween(cjs.Tween.get(this.shape_5).wait(1));

	// graph
	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("rgba(0,0,0,0.2)").s().p("AvcPeQmbmaAApEQAApDGbmZQGZmbJDAAQJEAAGaGbQGZGZAAJDQAAJEmZGaQmaGZpEAAQpDAAmZmZg");
	this.shape_6.setTransform(4.7,4.7);

	this.timeline.addTween(cjs.Tween.get(this.shape_6).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-140,284.7,284.7);
p.frameBounds = [rect];


(lib.preloader_13_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#FFFFFF","#FFCCFF"],[0,1],0,-59.9,0,60).s().p("AmoJIQgZgRgPgbQgOgeAAggIAAu7QAAggAOgeQAPgbAZgRQAZgQAdAAQAdAAAaAQILkHfQAZARAPAcQAOAcAAAfQAAAggOAcQgPAcgZARIrkHfQgaAQgdAAQgdAAgZgQg");
	this.shape.setTransform(2,0);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-46,-60,96,120);
p.frameBounds = [rect];


(lib.preloader_11_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("A07FeQigAAAAihIAAl5QAAihCgAAMAp3AAAQCgAAAAChIAAF5QAAChigAAg");
	this.shape.setTransform(150,35);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,300,70);
p.frameBounds = [rect];


(lib.preloader_10_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.098)").s().p("A0TgGIAAhkMAonAAAIAABkQqGBxqKAAQqIAAqPhxg");
	this.shape.setTransform(130,10.7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,260,21.5);
p.frameBounds = [rect];


(lib.preloader_8_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#F77EBB","#F82991"],[0,1],0,17,0,-17).s().p("Ax8CqQhHAAgygyQgygyABhGQgBhFAygyQAygyBHABMAj5AAAQBHgBAyAyQAxAyAABFQAABGgxAyQgyAyhHAAg");
	this.shape.setTransform(130,15);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// graph
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.lf(["#F77EBB","#F82991"],[0,1],0,-25,0,25).s().p("AyvD5QhTABg6g7Qg6g7AAhTIAAhiQAAhTA6g6QA6g6BTAAMAlfAAAQBTAAA6A6QA6A6ABBTIAABiQgBBTg6A7Qg6A7hTgBg");
	this.shape_1.setTransform(130,15);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-10,-10,280,50);
p.frameBounds = [rect];


(lib.preloader_7_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#66CCFF","#6699FF","#66CCFF"],[0,0.494,1],20,15,20,-15).s().p("A0TCVIAAkqMAonAAAIAAEqg");
	this.shape.setTransform(130,15);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,260,30);
p.frameBounds = [rect];


(lib.preloader_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("A3bXcMAAAgu3MAu3AAAMAAAAu3g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-150,-150,300,300);
p.frameBounds = [rect];


(lib.preloader_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#F82991").s().p("AgKDkQgUgHgWgOQhZgygrgmQgygsgdgwQgkg5ABg4QAAhRA/glQApgZAxAAQA5AAAnAZQAcAQAVAgQAVggAdgQQAmgZA6AAQAyAAAoAZQBAAlAABRQAAA4gkA5QgdAwgyAsQgrAmhZAyQgWAOgTAHQgHACgFAAQgFAAgFgCg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30,-23,60,46.1);
p.frameBounds = [rect];


(lib.preloader_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#F77EBB").s().p("EhduAu4MAAAhdvMC7dAAAMAAABdvg");
	this.shape.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.orientation_lock_10_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AhFAtIEQAAQAAjMiRiRQiPiRjPAAQiqAAiABjIk1k0QEBjiFeAAQGAAAEQERQEQERABF/IEHAAInmNIg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-88.5,180,177.1);
p.frameBounds = [rect];


(lib.orientation_lock_8_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#333333").s().p("AhTBUQgkgjABgxQgBgxAkgiQAjgjAwAAQAyAAAiAjQAjAiAAAxQAAAxgjAjQgiAjgyAAQgwAAgjgjg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-12,-12,24,24);
p.frameBounds = [rect];


(lib.orientation_lock_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#333333").s().p("AkgA8QgaAAgRgSQgSgRAAgZQAAgYASgRQARgSAaAAIJBAAQAZAAASASQASARAAAYQAAAZgSARQgSASgZAAg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-35,-6,70,12);
p.frameBounds = [rect];


(lib.orientation_lock_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#333333").s().p("AiwCwQhIhJgBhnQAAgWAFgWQAMhLA4g5QA5g4BLgMQAQgEASAAIAKgBIAOABQBeAEBEBEQBKBKAABmQAABnhKBJQhJBKhnAAQhmAAhKhKgAgKikQg+ADgsAtQgxAxAABDQAAATAEASQAJAuAkAiQAxAxBDAAQBEAAAxgxQAxgxAAhEQAAhDgxgxQgigkgugJQgLgDgMAAIgOgBIgKABg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-25,-25,50,50);
p.frameBounds = [rect];


(lib.orientation_lock_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("A1FbVMAAAg2pMAqLAAAMAAAA2pg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-135,-175,270,350);
p.frameBounds = [rect];


(lib.orientation_lock_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("EgRzAnEQiVgBhphpQhqhpAAiVMAAAhC3QAAiVBqhpQBphpCVgBMAjnAAAQCVABBpBpQBqBpAACVMAAABC3QAACVhqBpQhpBpiVABg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-150,-250,300,500);
p.frameBounds = [rect];


(lib.instruction_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.text = new cjs.Text("text", "100px 'Arial'");
	this.text.lineHeight = 114;
	this.text.lineWidth = 317;
	this.text.setTransform(-158.4,-55.8);

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-160.4,-57.8,321,115.8);
p.frameBounds = [rect];


(lib.instruction_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFCCFF").s().p("EhduAu4MAAAhdvMC7dAAAMAAABdvg");
	this.shape.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.wardrobe_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.wardrobe_img();
	this.instance.setTransform(-245,-275);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-245,-275,490,550);
p.frameBounds = [rect];


(lib.top_back_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.top6_back_img();
	this.instance.setTransform(-136,-92);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(5).to({_off:false},0).to({_off:true},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = null;
p.frameBounds = [rect, rect, rect, rect, rect, new cjs.Rectangle(-136,-92,272,184), null];


(lib.top_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.hero_hand1_img();
	this.instance.setTransform(-109.7,17.5);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(2).to({_off:false},0).to({_off:true},1).wait(1).to({_off:false},0).to({_off:true},1).wait(1));

	// graph
	this.instance_1 = new lib.top1_img();
	this.instance_1.setTransform(-175,-172.5);

	this.instance_2 = new lib.top2_img();
	this.instance_2.setTransform(-174,-200.5);

	this.instance_3 = new lib.top3_img();
	this.instance_3.setTransform(-177.5,-189.5);

	this.instance_4 = new lib.top4_img();
	this.instance_4.setTransform(-173.5,-123.5);

	this.instance_5 = new lib.top5_img();
	this.instance_5.setTransform(-184,-193);

	this.instance_6 = new lib.top6_img();
	this.instance_6.setTransform(-183,-126.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1}]}).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-175,-172.5,351,221);
p.frameBounds = [rect, new cjs.Rectangle(-174,-200.5,352,272), new cjs.Rectangle(-177.5,-189.5,358,267), new cjs.Rectangle(-173.5,-123.5,351,201), new cjs.Rectangle(-184,-193,380,270.5), new cjs.Rectangle(-183,-126.5,366,253)];


(lib.title_filter_body_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.title_filter_en_img();
	this.instance.setTransform(-100,-20);

	this.instance_1 = new lib.title_filter_ru_img();
	this.instance_1.setTransform(-100,-20);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-100,-20,200,40);
p.frameBounds = [rect, rect];


(lib.title_filter_body_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.title_filter_3_en_img();
	this.instance.setTransform(1,1,0.95,0.95);

	this.instance_1 = new lib.title_filter_3_ru_img();
	this.instance_1.setTransform(1,1,0.95,0.95);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(1,1,228,38);
p.frameBounds = [rect, rect];


(lib.title_filter_body_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.title_filter_2_en_img();

	this.instance_1 = new lib.title_filter_2_ru_img();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,240,40);
p.frameBounds = [rect, rect];


(lib.title_filter_body_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.title_filter_1_en_img();
	this.instance.setTransform(1,1,0.95,0.95);

	this.instance_1 = new lib.title_filter_1_ru_img();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(1,1,228,38);
p.frameBounds = [rect, new cjs.Rectangle(0,0,240,40)];


(lib.title_filter_body_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.title_filter_0_en_img();
	this.instance.setTransform(1,1,0.95,0.95);

	this.instance_1 = new lib.title_filter_0_ru_img();
	this.instance_1.setTransform(1,1,0.95,0.95);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(1,1,228,38);
p.frameBounds = [rect, rect];


(lib.table_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.table_2_img();
	this.instance.setTransform(-346,-125);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-346,-125,699,250);
p.frameBounds = [rect];


(lib.stick_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.stick_img();
	this.instance.setTransform(-245,-15);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-245,-15,490,30);
p.frameBounds = [rect];


(lib.spoon2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.mak1_img();
	this.instance.setTransform(33.1,16.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.spoon_img();
	this.instance_1.setTransform(-128,-71.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-128,-71.5,256,193.7);
p.frameBounds = [rect];


(lib.spoon = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.spoon_img();
	this.instance.setTransform(-128,-71.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-128,-71.5,256,143);
p.frameBounds = [rect];


(lib.shelf_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.shelf_img();
	this.instance.setTransform(-245,-25);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-245,-25,490,50);
p.frameBounds = [rect];


(lib.set_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF0000").s().p("AlgFhQiTiTAAjOQAAjNCTiTQCTiTDNAAQDOAACTCTQCTCTAADNQAADOiTCTQiTCTjOAAQjNAAiTiTg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-50,100,100);
p.frameBounds = [rect];


(lib.semicircular_arrow_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.semicircular_arrow_1_img();
	this.instance.setTransform(-120,-90);

	this.instance_1 = new lib.semicircular_arrow_2_img();
	this.instance_1.setTransform(-120,-90);

	this.instance_2 = new lib.semicircular_arrow_3_img();
	this.instance_2.setTransform(-120,-90);

	this.instance_3 = new lib.semicircular_arrow_4_img();
	this.instance_3.setTransform(-120,-90);

	this.instance_4 = new lib.semicircular_arrow_5_img();
	this.instance_4.setTransform(-120,-90);

	this.instance_5 = new lib.semicircular_arrow_6_img();
	this.instance_5.setTransform(-120,-90);

	this.instance_6 = new lib.semicircular_arrow_7_img();
	this.instance_6.setTransform(-120,-90);

	this.instance_7 = new lib.semicircular_arrow_8_img();
	this.instance_7.setTransform(-120,-90);

	this.instance_8 = new lib.semicircular_arrow_9_img();
	this.instance_8.setTransform(-120,-90);

	this.instance_9 = new lib.semicircular_arrow_10_img();
	this.instance_9.setTransform(-120,-90);

	this.instance_10 = new lib.semicircular_arrow_11_img();
	this.instance_10.setTransform(-120,-90);

	this.instance_11 = new lib.semicircular_arrow_12_img();
	this.instance_11.setTransform(-120,-90);

	this.instance_12 = new lib.semicircular_arrow_13_img();
	this.instance_12.setTransform(-120,-90);

	this.instance_13 = new lib.semicircular_arrow_14_img();
	this.instance_13.setTransform(-120,-90);

	this.instance_14 = new lib.semicircular_arrow_15_img();
	this.instance_14.setTransform(-120,-90);

	this.instance_15 = new lib.semicircular_arrow_16_img();
	this.instance_15.setTransform(-120,-90);

	this.instance_16 = new lib.semicircular_arrow_17_img();
	this.instance_16.setTransform(-120,-90);

	this.instance_17 = new lib.semicircular_arrow_18_img();
	this.instance_17.setTransform(-120,-90);

	this.instance_18 = new lib.semicircular_arrow_19_img();
	this.instance_18.setTransform(-120,-90);

	this.instance_19 = new lib.semicircular_arrow_20_img();
	this.instance_19.setTransform(-120,-90);

	this.instance_20 = new lib.semicircular_arrow_21_img();
	this.instance_20.setTransform(-120,-90);

	this.instance_21 = new lib.semicircular_arrow_22_img();
	this.instance_21.setTransform(-120,-90);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[{t:this.instance_8}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_10}]},1).to({state:[{t:this.instance_11}]},1).to({state:[{t:this.instance_12}]},1).to({state:[{t:this.instance_12}]},1).to({state:[{t:this.instance_12}]},1).to({state:[{t:this.instance_13}]},1).to({state:[{t:this.instance_14}]},1).to({state:[{t:this.instance_15}]},1).to({state:[{t:this.instance_16}]},1).to({state:[{t:this.instance_17}]},1).to({state:[{t:this.instance_18}]},1).to({state:[{t:this.instance_19}]},1).to({state:[{t:this.instance_20}]},1).to({state:[{t:this.instance_21}]},1).to({state:[]},1).wait(3));

	// bg
	this.instance_22 = new lib.semicircular_arrow_0_img();
	this.instance_22.setTransform(-120,-90);

	this.timeline.addTween(cjs.Tween.get(this.instance_22).wait(28));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-120,-90,240,180);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.round_arrow_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.round_arrow_1_img();
	this.instance.setTransform(-115,-105);

	this.instance_1 = new lib.round_arrow_2_img();
	this.instance_1.setTransform(-115,-105);

	this.instance_2 = new lib.round_arrow_3_img();
	this.instance_2.setTransform(-115,-105);

	this.instance_3 = new lib.round_arrow_4_img();
	this.instance_3.setTransform(-115,-105);

	this.instance_4 = new lib.round_arrow_5_img();
	this.instance_4.setTransform(-115,-105);

	this.instance_5 = new lib.round_arrow_6_img();
	this.instance_5.setTransform(-115,-105);

	this.instance_6 = new lib.round_arrow_7_img();
	this.instance_6.setTransform(-115,-105);

	this.instance_7 = new lib.round_arrow_8_img();
	this.instance_7.setTransform(-115,-105);

	this.instance_8 = new lib.round_arrow_9_img();
	this.instance_8.setTransform(-115,-105);

	this.instance_9 = new lib.round_arrow_10_img();
	this.instance_9.setTransform(-115,-105);

	this.instance_10 = new lib.round_arrow_11_img();
	this.instance_10.setTransform(-115,-105);

	this.instance_11 = new lib.round_arrow_12_img();
	this.instance_11.setTransform(-115,-105);

	this.instance_12 = new lib.round_arrow_13_img();
	this.instance_12.setTransform(-115,-105);

	this.instance_13 = new lib.round_arrow_14_img();
	this.instance_13.setTransform(-115,-105);

	this.instance_14 = new lib.round_arrow_15_img();
	this.instance_14.setTransform(-115,-105);

	this.instance_15 = new lib.round_arrow_16_img();
	this.instance_15.setTransform(-115,-105);

	this.instance_16 = new lib.round_arrow_17_img();
	this.instance_16.setTransform(-115,-105);

	this.instance_17 = new lib.round_arrow_18_img();
	this.instance_17.setTransform(-115,-105);

	this.instance_18 = new lib.round_arrow_19_img();
	this.instance_18.setTransform(-115,-105);
	this.instance_18._off = true;

	this.instance_19 = new lib.round_arrow_20_img();
	this.instance_19.setTransform(-115,-105);

	this.instance_20 = new lib.round_arrow_21_img();
	this.instance_20.setTransform(-115,-105);

	this.instance_21 = new lib.round_arrow_22_img();
	this.instance_21.setTransform(-115,-105);

	this.instance_22 = new lib.round_arrow_23_img();
	this.instance_22.setTransform(-115,-105);

	this.instance_23 = new lib.round_arrow_24_img();
	this.instance_23.setTransform(-115,-105);

	this.instance_24 = new lib.round_arrow_25_img();
	this.instance_24.setTransform(-115,-105);

	this.instance_25 = new lib.round_arrow_26_img();
	this.instance_25.setTransform(-115,-105);

	this.instance_26 = new lib.round_arrow_27_img();
	this.instance_26.setTransform(-115,-105);

	this.instance_27 = new lib.round_arrow_28_img();
	this.instance_27.setTransform(-115,-105);

	this.instance_28 = new lib.round_arrow_29_img();
	this.instance_28.setTransform(-115,-105);

	this.instance_29 = new lib.round_arrow_30_img();
	this.instance_29.setTransform(-115,-105);

	this.instance_30 = new lib.round_arrow_31_img();
	this.instance_30.setTransform(-115,-105);

	this.instance_31 = new lib.round_arrow_32_img();
	this.instance_31.setTransform(-115,-105);

	this.instance_32 = new lib.round_arrow_33_img();
	this.instance_32.setTransform(-115,-105);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[{t:this.instance_8}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_10}]},1).to({state:[{t:this.instance_11}]},1).to({state:[{t:this.instance_12}]},1).to({state:[{t:this.instance_13}]},1).to({state:[{t:this.instance_14}]},1).to({state:[{t:this.instance_15}]},1).to({state:[{t:this.instance_16}]},1).to({state:[{t:this.instance_17}]},1).to({state:[{t:this.instance_18}]},1).to({state:[{t:this.instance_18}]},1).to({state:[{t:this.instance_18}]},1).to({state:[{t:this.instance_18}]},1).to({state:[{t:this.instance_19}]},1).to({state:[{t:this.instance_20}]},1).to({state:[{t:this.instance_21}]},1).to({state:[{t:this.instance_22}]},1).to({state:[{t:this.instance_23}]},1).to({state:[{t:this.instance_24}]},1).to({state:[{t:this.instance_25}]},1).to({state:[{t:this.instance_26}]},1).to({state:[{t:this.instance_27}]},1).to({state:[{t:this.instance_28}]},1).to({state:[{t:this.instance_29}]},1).to({state:[{t:this.instance_30}]},1).to({state:[{t:this.instance_31}]},1).to({state:[{t:this.instance_32}]},1).to({state:[]},1).wait(3));
	this.timeline.addTween(cjs.Tween.get(this.instance_18).wait(19).to({_off:false},0).wait(3).to({_off:true},1).wait(17));

	// bg
	this.instance_33 = new lib.round_arrow_0_img();
	this.instance_33.setTransform(-115,-105);

	this.timeline.addTween(cjs.Tween.get(this.instance_33).wait(40));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-115,-105,230,210);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.pumpkin4_part10 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pumpkin4_part10_img();
	this.instance.setTransform(-35,-42);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-35,-42,70,84);
p.frameBounds = [rect];


(lib.pumpkin4_part9 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pumpkin4_part9_img();
	this.instance.setTransform(-35,-42);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-35,-42,70,84);
p.frameBounds = [rect];


(lib.pumpkin4_part8 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pumpkin4_part8_img();
	this.instance.setTransform(-164,-51);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-164,-51,328,102);
p.frameBounds = [rect];


(lib.pumpkin4_part7 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pumpkin4_part7_img();
	this.instance.setTransform(-25,-42);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-25,-42,50,84);
p.frameBounds = [rect];


(lib.pumpkin4_part6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pumpkin4_part6_img();
	this.instance.setTransform(-30,-40);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30,-40,60,80);
p.frameBounds = [rect];


(lib.pumpkin4_part5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pumpkin4_part5_img();
	this.instance.setTransform(-25,-42);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-25,-42,50,84);
p.frameBounds = [rect];


(lib.pumpkin4_part4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pumpkin4_part4_img();
	this.instance.setTransform(-30,-40);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30,-40,60,80);
p.frameBounds = [rect];


(lib.pumpkin4_part3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pumpkin4_part3_img();
	this.instance.setTransform(-164,-51);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-164,-51,328,102);
p.frameBounds = [rect];


(lib.pumpkin4_part2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pumpkin4_part2_img();
	this.instance.setTransform(-152.5,-41);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-152.5,-41,305,82);
p.frameBounds = [rect];


(lib.pumpkin4_part1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pumpkin4_part1_img();
	this.instance.setTransform(-187.5,-116);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-187.5,-116,375,232);
p.frameBounds = [rect];


(lib.pumpkin3_part13 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pumpkin3_part13_img();
	this.instance.setTransform(-50.5,-35);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50.5,-35,101,70);
p.frameBounds = [rect];


(lib.pumpkin3_part12 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pumpkin3_part12_img();
	this.instance.setTransform(-50.5,-35);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50.5,-35,101,70);
p.frameBounds = [rect];


(lib.pumpkin3_part11 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pumpkin3_part11_img();
	this.instance.setTransform(-20.5,-20);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20.5,-20,41,40);
p.frameBounds = [rect];


(lib.pumpkin3_part10 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pumpkin3_part10_img();
	this.instance.setTransform(-153,-55.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-153,-55.5,306,111);
p.frameBounds = [rect];


(lib.pumpkin3_part9 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pumpkin3_part9_img();
	this.instance.setTransform(-43,-26.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-43,-26.5,86,53);
p.frameBounds = [rect];


(lib.pumpkin3_part8 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pumpkin3_part8_img();
	this.instance.setTransform(-50.5,-35);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50.5,-35,101,70);
p.frameBounds = [rect];


(lib.pumpkin3_part7 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pumpkin3_part7_img();
	this.instance.setTransform(-43,-26.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-43,-26.5,86,53);
p.frameBounds = [rect];


(lib.pumpkin3_part6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pumpkin3_part6_img();
	this.instance.setTransform(-50.5,-35);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50.5,-35,101,70);
p.frameBounds = [rect];


(lib.pumpkin3_part5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pumpkin3_part5_img();
	this.instance.setTransform(-20.5,-15.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20.5,-15.5,41,31);
p.frameBounds = [rect];


(lib.pumpkin3_part4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pumpkin3_part4_img();
	this.instance.setTransform(-20.5,-14);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20.5,-14,41,28);
p.frameBounds = [rect];


(lib.pumpkin3_part3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pumpkin3_part3_img();
	this.instance.setTransform(-153,-55.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-153,-55.5,306,111);
p.frameBounds = [rect];


(lib.pumpkin3_part2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pumpkin3_part2_img();
	this.instance.setTransform(-146.5,-47);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-146.5,-47,293,94);
p.frameBounds = [rect];


(lib.pumpkin3_part1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pumpkin3_part1_img();
	this.instance.setTransform(-187.5,-116);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-187.5,-116,375,232);
p.frameBounds = [rect];


(lib.pumpkin2_part13 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pumpkin2_part13_img();
	this.instance.setTransform(-38,-31);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-38,-31,76,62);
p.frameBounds = [rect];


(lib.pumpkin2_part12 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pumpkin2_part12_img();
	this.instance.setTransform(-38,-31);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-38,-31,76,62);
p.frameBounds = [rect];


(lib.pumpkin2_part11 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pumpkin2_part11_img();
	this.instance.setTransform(-138,-38.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-138,-38.5,276,77);
p.frameBounds = [rect];


(lib.pumpkin2_part10 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pumpkin2_part10_img();
	this.instance.setTransform(-20,-25.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-25.5,40,51);
p.frameBounds = [rect];


(lib.pumpkin2_part9 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pumpkin2_part9_img();
	this.instance.setTransform(-29.5,-27);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-29.5,-27,59,54);
p.frameBounds = [rect];


(lib.pumpkin2_part8 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pumpkin2_part8_img();
	this.instance.setTransform(-38,-31);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-38,-31,76,62);
p.frameBounds = [rect];


(lib.pumpkin2_part7 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pumpkin2_part7_img();
	this.instance.setTransform(-29.5,-27);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-29.5,-27,59,54);
p.frameBounds = [rect];


(lib.pumpkin2_part6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pumpkin2_part6_img();
	this.instance.setTransform(-38,-31);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-38,-31,76,62);
p.frameBounds = [rect];


(lib.pumpkin2_part5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pumpkin2_part5_img();
	this.instance.setTransform(-20,-5.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-5.5,40,11);
p.frameBounds = [rect];


(lib.pumpkin2_part4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pumpkin2_part4_img();
	this.instance.setTransform(-16,-20);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-16,-20,32,40);
p.frameBounds = [rect];


(lib.pumpkin2_part3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pumpkin2_part3_img();
	this.instance.setTransform(-114.5,-30);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-114.5,-30,229,60);
p.frameBounds = [rect];


(lib.pumpkin2_part2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pumpkin2_part2_img();
	this.instance.setTransform(-138,-34.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-138,-34.5,276,69);
p.frameBounds = [rect];


(lib.pumpkin2_part1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pumpkin2_part1_img();
	this.instance.setTransform(-187.5,-116);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-187.5,-116,375,232);
p.frameBounds = [rect];


(lib.pumpkin1_part10 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pumpkin1_part10_img();
	this.instance.setTransform(-34,-30.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-34,-30.5,68,61);
p.frameBounds = [rect];


(lib.pumpkin1_part9 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pumpkin1_part9_img();
	this.instance.setTransform(-34,-30.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-34,-30.5,68,61);
p.frameBounds = [rect];


(lib.pumpkin1_part8 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pumpkin1_part8_img();
	this.instance.setTransform(-148,-71);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-148,-71,296,142);
p.frameBounds = [rect];


(lib.pumpkin1_part7 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pumpkin1_part7_img();
	this.instance.setTransform(-33,-25.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-33,-25.5,66,51);
p.frameBounds = [rect];


(lib.pumpkin1_part6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pumpkin1_part6_img();
	this.instance.setTransform(-34,-17.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-34,-17.5,68,35);
p.frameBounds = [rect];


(lib.pumpkin1_part5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pumpkin1_part5_img();
	this.instance.setTransform(-33,-25.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-33,-25.5,66,51);
p.frameBounds = [rect];


(lib.pumpkin1_part4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pumpkin1_part4_img();
	this.instance.setTransform(-34,-17.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-34,-17.5,68,35);
p.frameBounds = [rect];


(lib.pumpkin1_part3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pumpkin1_part3_img();
	this.instance.setTransform(-142.5,-61);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-142.5,-61,285,122);
p.frameBounds = [rect];


(lib.pumpkin1_part2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pumpkin1_part2_img();
	this.instance.setTransform(-148,-71);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-148,-71,296,142);
p.frameBounds = [rect];


(lib.pumpkin1_part1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pumpkin1_part1_img();
	this.instance.setTransform(-187.5,-116);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-187.5,-116,375,232);
p.frameBounds = [rect];


(lib.pumpkin_light1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pumpkin_light1_img();
	this.instance.setTransform(-187.5,-116);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-187.5,-116,375,232);
p.frameBounds = [rect];


(lib.pumpkin_front_part2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pumpkin_front_part2_img();
	this.instance.setTransform(-145.5,-75.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-145.5,-75.5,291,151);
p.frameBounds = [rect];


(lib.pumpkin_front_part1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pumpkin_front_part1_img();
	this.instance.setTransform(-187.5,-116);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-187.5,-116,375,232);
p.frameBounds = [rect];


(lib.pumpkin_decor_front = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.pumpkin_decor_front1_img();
	this.instance.setTransform(-78,-83);

	this.instance_1 = new lib.pumpkin_decor_front2_img();
	this.instance_1.setTransform(-76,-39);

	this.instance_2 = new lib.pumpkin_decor_front3_img();
	this.instance_2.setTransform(-111,4);

	this.instance_3 = new lib.pumpkin_decor_front4_img();
	this.instance_3.setTransform(-175,14);

	this.instance_4 = new lib.pumpkin_decor_front5_img();
	this.instance_4.setTransform(-111,-25);

	this.instance_5 = new lib.pumpkin_decor_front6_img();
	this.instance_5.setTransform(-48,-100);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-78,-83,156,166);
p.frameBounds = [rect, new cjs.Rectangle(-76,-39,174,116), new cjs.Rectangle(-111,4,238,99), new cjs.Rectangle(-175,14,285,101), new cjs.Rectangle(-111,-25,224,130), new cjs.Rectangle(-48,-100,150,199), null];


(lib.pumpkin_back = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pumpkin_back_img();
	this.instance.setTransform(-187.5,-116);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-187.5,-116,375,232);
p.frameBounds = [rect];


(lib.pum0 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pumpkin_front_part2_img();
	this.instance.setTransform(-146.5,-179.5);

	this.instance_1 = new lib.pumpkin_front_part1_img();
	this.instance_1.setTransform(-187.5,-52.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-187.5,-179.5,375,359.1);
p.frameBounds = [rect];


(lib.plate = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.plate_img();
	this.instance.setTransform(-112,-63);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-112,-63,224,126);
p.frameBounds = [rect];


(lib.object_12_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(35,35,45,0.008)").s().p("EgjJARLMAAAgiVMBGTAAAMAAAAiVg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-225,-110,450,220);
p.frameBounds = [rect];


(lib.object_11_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(35,35,45,0.008)").s().p("EgonAXcMAAAgu3MBRPAAAMAAAAu3g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-260,-150,520,300);
p.frameBounds = [rect];


(lib.object_10_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(35,35,45,0.008)").s().p("Ap7J8QkIkHAAl1QAAl0EIkHQEHkIF0AAQF1AAEHEIQEIEHAAF0QAAF1kIEHQkHEHl1ABQl0gBkHkHg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-90,180,180);
p.frameBounds = [rect];


(lib.object_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(35,35,45,0.008)").s().p("A3bMgIAA4/MAu3AAAIAAY/g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-150,-80,300,160);
p.frameBounds = [rect];


(lib.object_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(35,35,45,0.008)").s().p("A7mbnQrdrcAAwLQAAwLLdrcQLbrbQLgBQQMABLbLbQLcLcABQLQgBQLrcLcQrbLcwMABQwLgBrbrcg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-250,-250,500,500);
p.frameBounds = [rect];


(lib.object_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(35,35,45,0.008)").s().p("A3bLtIAA3ZMAu3AAAIAAXZg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-150,-75,300,150);
p.frameBounds = [rect];


(lib.object_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(35,35,45,0.008)").s().p("A4/LtIAA3ZMAx/AAAIAAXZg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-160,-75,320,150);
p.frameBounds = [rect];


(lib.object_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(35,35,45,0.008)").s().p("A7mbnQrcrcgBwLQABwKLcrcQLcrcQKgBQQLABLcLcQLdLcAAQKQAAQLrdLcQrcLcwLABQwKgBrcrcg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-250,-250,500,500);
p.frameBounds = [rect];


(lib.mak3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mak3_img();
	this.instance.setTransform(-41,-15.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-41,-15.5,82,31);
p.frameBounds = [rect];


(lib.mak2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.mak2_img();
	this.instance.setTransform(-45.5,-43);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45.5,-43,91,86);
p.frameBounds = [rect];


(lib.lower_shadow_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.lower_shadow_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,1200,200);
p.frameBounds = [rect];


(lib.location_1_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.location_1_4_img();
	this.instance.setTransform(-140,-140);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-140,280,280);
p.frameBounds = [rect];


(lib.location_1_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.location_1_3_img();
	this.instance.setTransform(-140,-140);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-140,280,280);
p.frameBounds = [rect];


(lib.location_1_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.location_1_2_img();
	this.instance.setTransform(-140,-140);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-140,280,280);
p.frameBounds = [rect];


(lib.location_1_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.location_1_1_img();
	this.instance.setTransform(-140,-140);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-140,280,280);
p.frameBounds = [rect];


(lib.location_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.location_0_img();
	this.instance.setTransform(-140,-140);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-140,280,280);
p.frameBounds = [rect];


(lib.ll4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.l4_img();
	this.instance.setTransform(-80,-80);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect];


(lib.ll3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.l3_img();
	this.instance.setTransform(-80,-80);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect];


(lib.ll2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.l2_img();
	this.instance.setTransform(-80,-80);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect];


(lib.ll1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.l1_img();
	this.instance.setTransform(-80,-80);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect];


(lib.leaf_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.leaf1_img();
	this.instance.setTransform(-340.5,-67);

	this.instance_1 = new lib.leaf2_img();
	this.instance_1.setTransform(-255,-249.9);

	this.instance_2 = new lib.leaf3_img();
	this.instance_2.setTransform(-398,-243.9);

	this.instance_3 = new lib.leaf4_img();
	this.instance_3.setTransform(-218,-273);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-340.5,-67,681,134);
p.frameBounds = [rect, new cjs.Rectangle(-255,-249.9,340,350), new cjs.Rectangle(-398,-243.9,721,340), new cjs.Rectangle(-218,-273,559,388), null];


(lib.knife = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.knife_img();
	this.instance.setTransform(-143,-18.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-143,-18.5,286,37);
p.frameBounds = [rect];


(lib.indicator_part_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.indicator_part_4_img();
	this.instance.setTransform(-20,-20);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.indicator_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.indicator_2_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,220,30);
p.frameBounds = [rect];


(lib.indicator_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.indicator_1_img();
	this.instance.setTransform(-140,-40);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-40,280,80);
p.frameBounds = [rect];


(lib.hint_filter_arrow_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.hint_filter_arrow_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.hint_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.hint_2_img();
	this.instance.setTransform(-33,-51.1,0.825,0.825);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-33,-51.1,66,102.3);
p.frameBounds = [rect];


(lib.hint_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.hint_1_img();
	this.instance.setTransform(-110,-80);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-110,-80,220,160);
p.frameBounds = [rect];


(lib.head = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.head1_img();
	this.instance.setTransform(-115.5,-95);

	this.instance_1 = new lib.head2_img();
	this.instance_1.setTransform(-115.5,-95);

	this.instance_2 = new lib.head3_img();
	this.instance_2.setTransform(-115.5,-95);

	this.instance_3 = new lib.head4_img();
	this.instance_3.setTransform(-115.5,-95);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},30).to({state:[{t:this.instance_2}]},3).to({state:[{t:this.instance_3}]},3).to({state:[{t:this.instance_2}]},31).to({state:[{t:this.instance_1}]},3).to({state:[{t:this.instance}]},3).wait(113));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-115.5,-95,231,190);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.hat_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.hat1_img();
	this.instance.setTransform(-85.5,-77);

	this.instance_1 = new lib.hat2_img();
	this.instance_1.setTransform(-74,-96);

	this.instance_2 = new lib.hat3_img();
	this.instance_2.setTransform(-101,-104);

	this.instance_3 = new lib.hat4_img();
	this.instance_3.setTransform(-101,-99);

	this.instance_4 = new lib.hat5_img();
	this.instance_4.setTransform(-83,-121);

	this.instance_5 = new lib.hat6_img();
	this.instance_5.setTransform(-107,-110);

	this.instance_6 = new lib.hat7_img();
	this.instance_6.setTransform(-93,-123);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-85.5,-77,171,154);
p.frameBounds = [rect, new cjs.Rectangle(-74,-96,222,199), new cjs.Rectangle(-101,-104,217,195), new cjs.Rectangle(-101,-99,224,179), new cjs.Rectangle(-83,-121,181,213), new cjs.Rectangle(-107,-110,240,194), new cjs.Rectangle(-93,-123,191,222), null];


(lib.hanger = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hanger_img();
	this.instance.setTransform(-75,-42);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-75,-42,150,84);
p.frameBounds = [rect];


(lib.hair_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.hair1_img();
	this.instance.setTransform(-63,-62.5);

	this.instance_1 = new lib.hair2_img();
	this.instance_1.setTransform(-123,-125);

	this.instance_2 = new lib.hair3_img();
	this.instance_2.setTransform(-141,-66);

	this.instance_3 = new lib.hair4_img();
	this.instance_3.setTransform(-126,-116);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = null;
p.frameBounds = [rect, new cjs.Rectangle(-63,-62.5,127,127), new cjs.Rectangle(-123,-125,251,327), new cjs.Rectangle(-141,-66,316,407), new cjs.Rectangle(-126,-116,279,423)];


(lib.glasses_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.glasses1_img();
	this.instance.setTransform(-48.5,-18.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-48.5,-18.5,97,37);
p.frameBounds = [rect, null];


(lib.glasses_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.glasses1_img();
	this.instance.setTransform(-48.5,-18.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(35,35,45,0.008)").s().p("Aq7GPIAAsdIV3AAIAAMdg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70,-40,140,80);
p.frameBounds = [rect];


(lib.fringe_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.fringe0_img();
	this.instance.setTransform(-115.5,-95);

	this.instance_1 = new lib.fringle1_img();
	this.instance_1.setTransform(-96,-95.5);

	this.instance_2 = new lib.fringle2_img();
	this.instance_2.setTransform(-56,-92.5);

	this.instance_3 = new lib.fringle3_img();
	this.instance_3.setTransform(-60,-99.5);

	this.instance_4 = new lib.fringle4_img();
	this.instance_4.setTransform(-66,-95.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-115.5,-95,231,190);
p.frameBounds = [rect, new cjs.Rectangle(-96,-95.5,175,155), new cjs.Rectangle(-56,-92.5,113,98), new cjs.Rectangle(-60,-99.5,144,189), new cjs.Rectangle(-66,-95.5,126,106)];


(lib.flame4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.flame4_1_img();
	this.instance.setTransform(14,0);

	this.instance_1 = new lib.flame4_2_img();
	this.instance_1.setTransform(14,0);

	this.instance_2 = new lib.flame4_3_img();
	this.instance_2.setTransform(14,0);

	this.instance_3 = new lib.flame4_4_img();
	this.instance_3.setTransform(14,0);

	this.instance_4 = new lib.flame4_5_img();
	this.instance_4.setTransform(14,0);

	this.instance_5 = new lib.flame4_6_img();
	this.instance_5.setTransform(14,0);

	this.instance_6 = new lib.flame4_7_img();
	this.instance_6.setTransform(14,0);

	this.instance_7 = new lib.flame4_8_img();
	this.instance_7.setTransform(14,0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},2).to({state:[{t:this.instance_2}]},2).to({state:[{t:this.instance_3}]},2).to({state:[{t:this.instance_4}]},2).to({state:[{t:this.instance_5}]},2).to({state:[{t:this.instance_6}]},2).to({state:[{t:this.instance_7}]},2).wait(2));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(14,0,23,56);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.flame3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.flame3_1_img();
	this.instance.setTransform(14,0);

	this.instance_1 = new lib.flame3_2_img();
	this.instance_1.setTransform(14,0);

	this.instance_2 = new lib.flame3_3_img();
	this.instance_2.setTransform(14,0);

	this.instance_3 = new lib.flame3_4_img();
	this.instance_3.setTransform(14,0);

	this.instance_4 = new lib.flame3_5_img();
	this.instance_4.setTransform(14,0);

	this.instance_5 = new lib.flame3_6_img();
	this.instance_5.setTransform(14,0);

	this.instance_6 = new lib.flame3_7_img();
	this.instance_6.setTransform(14,0);

	this.instance_7 = new lib.flame3_8_img();
	this.instance_7.setTransform(14,0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},2).to({state:[{t:this.instance_2}]},2).to({state:[{t:this.instance_3}]},2).to({state:[{t:this.instance_4}]},2).to({state:[{t:this.instance_5}]},2).to({state:[{t:this.instance_6}]},2).to({state:[{t:this.instance_7}]},2).wait(2));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(14,0,23,56);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.flame2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.flame2_1_img();
	this.instance.setTransform(14,0);

	this.instance_1 = new lib.flame2_2_img();
	this.instance_1.setTransform(14,0);

	this.instance_2 = new lib.flame2_3_img();
	this.instance_2.setTransform(14,0);

	this.instance_3 = new lib.flame2_4_img();
	this.instance_3.setTransform(14,0);

	this.instance_4 = new lib.flame2_5_img();
	this.instance_4.setTransform(14,0);

	this.instance_5 = new lib.flame2_6_img();
	this.instance_5.setTransform(14,0);

	this.instance_6 = new lib.flame2_7_img();
	this.instance_6.setTransform(14,0);

	this.instance_7 = new lib.flame2_8_img();
	this.instance_7.setTransform(14,0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},2).to({state:[{t:this.instance_2}]},2).to({state:[{t:this.instance_3}]},2).to({state:[{t:this.instance_4}]},2).to({state:[{t:this.instance_5}]},2).to({state:[{t:this.instance_6}]},2).to({state:[{t:this.instance_7}]},2).wait(2));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(14,0,23,56);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.flame1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.flame1_img();
	this.instance.setTransform(14,0);

	this.instance_1 = new lib.flame2_img();
	this.instance_1.setTransform(14,0);

	this.instance_2 = new lib.flame3_img();
	this.instance_2.setTransform(14,0);

	this.instance_3 = new lib.flame4_img();
	this.instance_3.setTransform(14,0);

	this.instance_4 = new lib.flame5_img();
	this.instance_4.setTransform(14,0);

	this.instance_5 = new lib.flame6_img();
	this.instance_5.setTransform(14,0);

	this.instance_6 = new lib.flame7_img();
	this.instance_6.setTransform(14,0);

	this.instance_7 = new lib.flame8_img();
	this.instance_7.setTransform(14,0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},2).to({state:[{t:this.instance_2}]},2).to({state:[{t:this.instance_3}]},2).to({state:[{t:this.instance_4}]},2).to({state:[{t:this.instance_5}]},2).to({state:[{t:this.instance_6}]},2).to({state:[{t:this.instance_7}]},2).wait(2));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(14,0,23,56);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.filters_body_open_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.filters_open_img();
	this.instance.setTransform(-45,-25);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-25,90,50);
p.frameBounds = [rect];


(lib.filters_body_exit_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.filters_exit_img();
	this.instance.setTransform(-45,-25);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-25,90,50);
p.frameBounds = [rect];


(lib.filters_bg_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.filters_bg_img();
	this.instance.setTransform(-190,-130);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-190,-130,380,260);
p.frameBounds = [rect];


(lib.earrings_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.earring1_img();
	this.instance.setTransform(-7,-29.5);

	this.instance_1 = new lib.earring2_img();
	this.instance_1.setTransform(-8.8,-31.5);

	this.instance_2 = new lib.earring3_img();
	this.instance_2.setTransform(-9.3,-31);

	this.instance_3 = new lib.earring4_img();
	this.instance_3.setTransform(-14.8,-29.5);

	this.instance_4 = new lib.earring5_img();
	this.instance_4.setTransform(-11.8,-31);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-7,-29.5,14,59);
p.frameBounds = [rect, new cjs.Rectangle(-8.8,-31.5,16,32), new cjs.Rectangle(-9.3,-31,16,33), new cjs.Rectangle(-14.8,-29.5,24,21), new cjs.Rectangle(-11.8,-31,21,27), null];


(lib.earrings_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.earring5_img();
	this.instance.setTransform(-10.5,-13.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(35,35,45,0.008)").s().p("AmOGQIAAsfIMdAAIAAMfg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-40,80,80);
p.frameBounds = [rect];


(lib.earrings_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.earring4_img();
	this.instance.setTransform(-12,-10.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(35,35,45,0.008)").s().p("AmOGQIAAsfIMdAAIAAMfg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-40,80,80);
p.frameBounds = [rect];


(lib.earrings_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.earring3_img();
	this.instance.setTransform(-8,-16.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(35,35,45,0.008)").s().p("AkqGPIAAsdIJVAAIAAMdg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30,-40,60,80);
p.frameBounds = [rect];


(lib.earrings_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.earring2_img();
	this.instance.setTransform(-8,-16);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(35,35,45,0.008)").s().p("AkqGPIAAsdIJVAAIAAMdg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30,-40,60,80);
p.frameBounds = [rect];


(lib.earrings_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.earring1_img();
	this.instance.setTransform(-7,-29.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(35,35,45,0.008)").s().p("AkqGPIAAsdIJVAAIAAMdg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30,-40,60,80);
p.frameBounds = [rect];


(lib.checkpoint_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF0000").s().p("AmOPnIAA/NIMdAAIAAfNg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-100,80,200);
p.frameBounds = [rect];


(lib.check_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.check_1_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.category_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.category_5_img();
	this.instance.setTransform(-58,-58);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// shadow
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.298)").s().p("AklI+Qh0AAhShSQhThRAAh1IAApLQAAh0BThSQBShTB0AAIJLAAQB1AABRBTQBSBSAAB0IAAJLQAAB1hSBRQhRBSh1AAg");
	this.shape.setTransform(4,4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-58,-58,119.5,119.5);
p.frameBounds = [rect];


(lib.category_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.category_4_img();
	this.instance.setTransform(-58,-58);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// shadow
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.298)").s().p("AklI+Qh0AAhShSQhThRAAh1IAApLQAAh0BThSQBShTB0AAIJLAAQB1AABRBTQBSBSAAB0IAAJLQAAB1hSBRQhRBSh1AAg");
	this.shape.setTransform(4,4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-58,-58,119.5,119.5);
p.frameBounds = [rect];


(lib.category_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.category_3_img();
	this.instance.setTransform(-58,-58);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// shadow
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.298)").s().p("AklI+Qh0AAhShSQhThRAAh1IAApLQAAh0BThSQBShTB0AAIJLAAQB1AABRBTQBSBSAAB0IAAJLQAAB1hSBRQhRBSh1AAg");
	this.shape.setTransform(4,4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-58,-58,119.5,119.5);
p.frameBounds = [rect];


(lib.category_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.category_2_img();
	this.instance.setTransform(-58,-58);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// shadow
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.298)").s().p("AklI+Qh1AAhRhSQhShRAAh1IAApLQAAh1BShRQBRhSB1AAIJLAAQB1AABRBSQBSBRAAB1IAAJLQAAB1hSBRQhRBSh1AAg");
	this.shape.setTransform(4,4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-58,-58,119.5,119.5);
p.frameBounds = [rect];


(lib.category_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.category_1_img();
	this.instance.setTransform(-58,-58);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// shadow
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.298)").s().p("AklI+Qh0AAhShSQhThRAAh1IAApLQAAh0BThSQBShTB0AAIJLAAQB1AABRBTQBSBSAAB0IAAJLQAAB1hSBRQhRBSh1AAg");
	this.shape.setTransform(4,4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-58,-58,119.5,119.5);
p.frameBounds = [rect];


(lib.candle2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.fitil_img();
	this.instance.setTransform(-4,-69);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.candle2_img();
	this.instance_1.setTransform(-32.5,-48.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-32.5,-69,65,117.6);
p.frameBounds = [rect];


(lib.bottom_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.hero_hand2_img();
	this.instance.setTransform(-168.2,-165.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(6));

	// graph
	this.instance_1 = new lib.bottom1_img();
	this.instance_1.setTransform(-113,-112.5);

	this.instance_2 = new lib.bottom2_img();
	this.instance_2.setTransform(-127.5,-117.5);

	this.instance_3 = new lib.bottom3_img();
	this.instance_3.setTransform(-104,-113.5);

	this.instance_4 = new lib.bottom4_img();
	this.instance_4.setTransform(-154,-119);

	this.instance_5 = new lib.bottom5_img();
	this.instance_5.setTransform(-102,-106);

	this.instance_6 = new lib.bottom6_img();
	this.instance_6.setTransform(-99,-105);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1}]}).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-168.2,-165.5,348,278);
p.frameBounds = [rect, new cjs.Rectangle(-168.2,-165.5,348,279), new cjs.Rectangle(-168.2,-165.5,348,280), new cjs.Rectangle(-168.2,-165.5,348,252.5), rect=new cjs.Rectangle(-168.2,-165.5,348,278.5), rect];


(lib.body_title_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{en:0,ru:1,de:2,fr:3,es:4,pt:5,tr:6,ja:7});

	// graph
	this.instance = new lib.title_en_img();
	this.instance.setTransform(-200,-113);

	this.instance_1 = new lib.title_ru_img();
	this.instance_1.setTransform(-200,-113);

	this.instance_2 = new lib.title_de_img();
	this.instance_2.setTransform(-200,-113);

	this.instance_3 = new lib.title_fr_img();
	this.instance_3.setTransform(-200,-113);

	this.instance_4 = new lib.title_es_img();
	this.instance_4.setTransform(-200,-113);

	this.instance_5 = new lib.title_pt_img();
	this.instance_5.setTransform(-200,-113);

	this.instance_6 = new lib.title_tr_img();
	this.instance_6.setTransform(-200,-113);

	this.instance_7 = new lib.title_ja_img();
	this.instance_7.setTransform(-200,-113);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-113,400,225);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect];


(lib.body_pointer_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.pointer_img();
	this.instance.setTransform(-112,-59);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-112,-59,120,120);
p.frameBounds = [rect];


(lib.body_nav_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.nav_img();
	this.instance.setTransform(-90,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-60,180,120);
p.frameBounds = [rect];


(lib.bg_title_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.bg_title_img();
	this.instance.setTransform(-200,-113);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-113,400,225);
p.frameBounds = [rect];


(lib.background_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.background_1_img();
	this.instance.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.animation_for_pointer_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.animation_for_pointer_1_img();
	this.instance.setTransform(-90,-90);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-90,180,180);
p.frameBounds = [rect];


(lib.curtain_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.curtain_3_img();
	this.instance.setTransform(-300,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-300,-300,600,600);
p.frameBounds = [rect];


(lib.curtain_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("EhdvAu4MAAAhdvMC7eAAAMAAABdvg");
	this.shape.setTransform(600,300);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,1200,600);
p.frameBounds = [rect];


(lib.curtain_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.curtain_2_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,1200,600);
p.frameBounds = [rect];


(lib.curtain_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.curtain_1_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,1200,600);
p.frameBounds = [rect];


(lib.copyright_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.copyright_img();
	this.instance.setTransform(-250,-150);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-250,-150,500,300);
p.frameBounds = [rect];


(lib.copyright_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.498)").s().p("EhduAu4MAAAhdvMC7dAAAMAAABdvg");
	this.shape.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.radio_button_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.radio_button_0_img();
	this.instance.setTransform(-20,-20,0.222,0.222);

	this.instance_1 = new lib.radio_button_1_img();
	this.instance_1.setTransform(-20,-20,0.222,0.222);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect, rect];


(lib.output_numbers_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// numbers
	this.instance = new lib.output_numbers_0_img();
	this.instance.setTransform(-20,-20);

	this.instance_1 = new lib.output_numbers_1_img();
	this.instance_1.setTransform(-20,-20);

	this.instance_2 = new lib.output_numbers_2_img();
	this.instance_2.setTransform(-20,-20);

	this.instance_3 = new lib.output_numbers_3_img();
	this.instance_3.setTransform(-20,-20);

	this.instance_4 = new lib.output_numbers_4_img();
	this.instance_4.setTransform(-20,-20);

	this.instance_5 = new lib.output_numbers_5_img();
	this.instance_5.setTransform(-20,-20);

	this.instance_6 = new lib.output_numbers_6_img();
	this.instance_6.setTransform(-20,-20);

	this.instance_7 = new lib.output_numbers_7_img();
	this.instance_7.setTransform(-20,-20);

	this.instance_8 = new lib.output_numbers_8_img();
	this.instance_8.setTransform(-20,-20);

	this.instance_9 = new lib.output_numbers_9_img();
	this.instance_9.setTransform(-20,-20);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[{t:this.instance_8}]},1).to({state:[{t:this.instance_9}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.ParticleGravityExplosionMC = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.gravity_explosion_1_img();
	this.instance.setTransform(-18,-18,0.75,0.75);

	this.instance_1 = new lib.gravity_explosion_2_img();
	this.instance_1.setTransform(-24,-24);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-18,-18,36,36);
p.frameBounds = [rect, new cjs.Rectangle(-24,-24,48,48)];


(lib.explosion_0_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_6 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(6).call(this.frame_6).wait(1));

	// animation
	this.instance = new lib.explosion_0_1_img();
	this.instance.setTransform(-35,-32.5);

	this.instance_1 = new lib.explosion_1_1_img();
	this.instance_1.setTransform(-35,-33);

	this.instance_2 = new lib.explosion_2_1_img();
	this.instance_2.setTransform(-35,-33);

	this.instance_3 = new lib.explosion_3_1_img();
	this.instance_3.setTransform(-35,-33);

	this.instance_4 = new lib.explosion_4_1_img();
	this.instance_4.setTransform(-35,-33);

	this.instance_5 = new lib.explosion_5_1_img();
	this.instance_5.setTransform(-35,-33);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-35,-32.5,70,65);
p.frameBounds = [rect, rect=new cjs.Rectangle(-35,-33,70,65), rect, rect, rect, rect, null];


(lib.track_move_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.track_move_img();
	this.instance.setTransform(-50,-50);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-50,100,100);
p.frameBounds = [rect];


(lib.sound_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.sound_2_img();
	this.instance.setTransform(-50,-50);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-50,100,100);
p.frameBounds = [rect];


(lib.sound_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.sound_1_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.remove_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(2));

	// bg
	this.instance = new lib.remove_1_img();
	this.instance.setTransform(-40,-40);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-40,80,80);
p.frameBounds = [rect, null];


(lib.play_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.play_1_img();
	this.instance.setTransform(-95,-95);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect];


(lib.photo_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.photo_1_img();
	this.instance.setTransform(-95,-95);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect];


(lib.next_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.next_1_img();
	this.instance.setTransform(-95,-95);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect];


(lib.more_games_15_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_19_img();
	this.instance.setTransform(-0.4,-0.2,0.26,0.26);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-0.4,-0.2,8.1,8);
p.frameBounds = [rect];


(lib.more_games_14_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_18_img();
	this.instance.setTransform(0,0.1,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0.1,16.6,27.4);
p.frameBounds = [rect];


(lib.more_games_13_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_17_img();
	this.instance.setTransform(-0.1,-0.1,0.24,0.24);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-0.1,-0.1,23.8,24);
p.frameBounds = [rect];


(lib.more_games_12_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.more_games_1_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,50,50);
p.frameBounds = [rect];


(lib.more_games_11_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_16_img();
	this.instance.setTransform(2.7,-7.5,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(2.7,-7.5,41.1,43.2);
p.frameBounds = [rect];


(lib.more_games_10_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_6_img();
	this.instance.setTransform(-69.8,-64.1,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-69.8,-64.1,139.7,128.2);
p.frameBounds = [rect];


(lib.more_games_9_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.more_games_15_img();
	this.instance.setTransform(0,0,0.822,0.822);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,82.2,60);
p.frameBounds = [rect];


(lib.more_games_8_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.more_games_14_img();
	this.instance.setTransform(0.3,0.1,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0.3,0.1,49.7,67.7);
p.frameBounds = [rect];


(lib.more_games_7_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_13_img();
	this.instance.setTransform(0.1,-0.1,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0.1,-0.1,7.2,7.9);
p.frameBounds = [rect];


(lib.more_games_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_10_img();
	this.instance.setTransform(0,1.5,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,1.5,133.9,135.4);
p.frameBounds = [rect];


(lib.more_games_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_9_img();
	this.instance.setTransform(0.1,-0.1,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0.1,-0.1,133.9,114.5);
p.frameBounds = [rect];


(lib.more_games_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_8_img();
	this.instance.setTransform(-0.1,0,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-0.1,0,134.7,95.1);
p.frameBounds = [rect];


(lib.more_games_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_7_img();
	this.instance.setTransform(-0.3,0,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-0.3,0,134.7,123.1);
p.frameBounds = [rect];


(lib.logotype_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.logotype_img();
	this.instance.setTransform(-170,-40);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A4CGPQihABAAigIAAnfQAAigChABMAwFAAAQChgBAACgIAAHfQAACgihgBg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-170,-40,340,80);
p.frameBounds = [rect];


(lib.logo_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.logo_1_img();
	this.instance.setTransform(-110,-40);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("At5GPQhWABg+g+Qg9g9AAhYIAAl5QAAhYA9g9QA+g+BWABIbzAAQBWgBA+A+QA9A9AABYIAAF5QAABYg9A9Qg+A+hWgBg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-110,-40,220,80);
p.frameBounds = [rect];


(lib.instruction_1_mc_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.instruction_1_img();
	this.instance.setTransform(-95,-95);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect];


(lib.full_screen_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.full_screen_2_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.full_screen_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.full_screen_1_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.free_games_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.free_games_2_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.free_games_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.free_games_1_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.facebook_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.facebook_img();
	this.instance.setTransform(-60,-60,0.667,0.667);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.Cursor = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{"default":0});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF0000").s().p("Aj2D3QhnhnAAiQQAAiPBnhnQBnhnCPAAQCQAABnBnQBnBnAACPQAACQhnBnQhnBniQAAQiPAAhnhng");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-35,-35,70,70);
p.frameBounds = [rect];


(lib.credits_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.credits_1_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.bg_small_buttons_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.bg_small_buttons_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.bg_large_buttons_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.bg_large_buttons_img();
	this.instance.setTransform(-95,-95);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect];


(lib.beam_light_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
		this.mouseChildren = false;
		this.mouseEnabled = false;
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["rgba(255,255,255,0)","rgba(255,255,255,0.298)","rgba(255,255,255,0)"],[0.024,0.494,0.984],-75.1,0,74.9,0).s().p("EgLsAnEMAAAhOHIXZAAMAAABOHg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-75,-250,150,500);
p.frameBounds = [rect];


(lib.banner_play_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.banner_play_2_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.banner_play_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.banner_play_1_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.again_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.again_1_img();
	this.instance.setTransform(-95,-95);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect];


(lib.redirect_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// title
	this.instance = new lib.title_redirect_mc();
	this.instance.setTransform(0,220);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(220));

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AAdedIgdgkIgcAkI9OAAMAAAg85MA7VAAAMAAAA85g");
	mask.setTransform(0,5);

	// image_1
	this.instance_1 = new lib.redirect_4_mc();

	this.instance_1.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(39).to({alpha:0.012},15).to({_off:true},1).wait(149).to({_off:false,scaleX:0.5,scaleY:0.5,x:95,y:95},0).to({scaleX:1,scaleY:1,x:0,y:0,alpha:1},15).wait(1));

	// image_2
	this.instance_2 = new lib.redirect_5_mc();
	this.instance_2._off = true;

	this.instance_2.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(39).to({_off:false},0).wait(55).to({alpha:0.012},15).to({_off:true},1).wait(39).to({_off:false,scaleX:0.5,scaleY:0.5,x:-95,y:-95},0).to({scaleX:1,scaleY:1,x:0,y:0,alpha:1},15).wait(56));

	// image_1
	this.instance_3 = new lib.redirect_4_mc();
	this.instance_3._off = true;

	this.instance_3.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(94).to({_off:false},0).wait(70).to({_off:true},1).wait(55));

	// bg
	this.instance_4 = new lib.redirect_3_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(220));

	// hit
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("EggyAlgMAAAhK/MBBlAAAMAAABK/g");
	this.shape.setTransform(0,30);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(220));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-210,-210,420,480.1);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.preloader_16_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.preloader_13_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(29).to({scaleX:1.25,scaleY:1.25,x:-10},5).to({x:10},10).to({scaleX:1,scaleY:1,x:0},5).wait(41));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-46,-60,96,120);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-50.3,-63,100.8,126), new cjs.Rectangle(-54.5,-66,105.6,132), new cjs.Rectangle(-58.8,-69,110.4,138), new cjs.Rectangle(-63.2,-72,115.2,144), new cjs.Rectangle(-67.5,-75,120,150), new cjs.Rectangle(-65.4,-75,120,150), new cjs.Rectangle(-63.4,-75,120,150), new cjs.Rectangle(-61.4,-75,120,150), new cjs.Rectangle(-59.5,-75,120,150), new cjs.Rectangle(-57.5,-75,120,150), new cjs.Rectangle(-55.5,-75,120,150), new cjs.Rectangle(-53.5,-75,120,150), new cjs.Rectangle(-51.5,-75,120,150), new cjs.Rectangle(-49.5,-75,120,150), new cjs.Rectangle(-47.5,-75,120,150), new cjs.Rectangle(-47.2,-72,115.2,144), new cjs.Rectangle(-47,-69,110.4,138), new cjs.Rectangle(-46.7,-66,105.6,132), new cjs.Rectangle(-46.4,-63,100.8,126), rect=new cjs.Rectangle(-46,-60,96,120), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.preloader_14_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// icon
	this.instance = new lib.preloader_16_mc();
	this.instance.setTransform(8,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.preloader_15_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-140,284.7,284.7);
p.frameBounds = [rect];


(lib.preloader_12_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.preloader_14_mc();
	this.instance.setTransform(0,0.1,0.462,0.462,0,0,0,0,0.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// shadow
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.098)").s().p("AntHuQjOjNAAkhQAAkgDOjOQAygyA5gmQCph1DZAAQDaAACqB1QA4AmAzAyQDMDOABEgQgBEhjMDNQjODOkhAAQkgAAjNjOg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// bg
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("rgba(255,255,255,0.008)").s().p("Ap7J8QkHkIgBl0QABlzEHkIQBChBBHgxQDbiWEXAAQEYAADbCWQBIAxBBBBQEIEIAAFzQAAF0kIEIQkHEHl1ABQlzgBkIkHg");

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-90,180,180);
p.frameBounds = [rect];


(lib.preloader_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_99 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(99).call(this.frame_99).wait(1));

	// decor
	this.instance = new lib.preloader_18_mc();
	this.instance.setTransform(130,32,0.4,0.4);

	this.instance_1 = new lib.preloader_18_mc();
	this.instance_1.setTransform(130,-2,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(100));

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AAVCVIgVgYIgUAYIxtAAQg7gBgqgrQgrgqgCg8IAAgFQACg8ArgqQAqgrA7gCIRtAAIAUAaIAVgaIRtAAQA7ACArArQAqAqACA8IAAAFQgCA8gqAqQgrArg7ABg");
	mask.setTransform(130,15);

	// shadow
	this.instance_2 = new lib.preloader_10_mc();

	this.instance_2.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(100));

	// animation
	this.instance_3 = new lib.preloader_7_mc();
	this.instance_3.setTransform(0,0,0.003,1);

	this.instance_3.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({scaleX:1},99).wait(1));

	// bg
	this.instance_4 = new lib.preloader_8_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(100));

	// shadow
	this.instance_5 = new lib.preloader_11_mc();
	this.instance_5.setTransform(-20,-20);
	this.instance_5.alpha = 0.102;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(100));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,300,70);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.preloader_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.preloader_2_mc();
	this.instance.setTransform(-525,0);

	this.instance_1 = new lib.preloader_2_mc();
	this.instance_1.setTransform(-455,0);

	this.instance_2 = new lib.preloader_2_mc();
	this.instance_2.setTransform(-385,0);

	this.instance_3 = new lib.preloader_2_mc();
	this.instance_3.setTransform(-315,0);

	this.instance_4 = new lib.preloader_2_mc();
	this.instance_4.setTransform(-245,0);

	this.instance_5 = new lib.preloader_2_mc();
	this.instance_5.setTransform(-105.5,0);

	this.instance_6 = new lib.preloader_2_mc();
	this.instance_6.setTransform(-175,0);

	this.instance_7 = new lib.preloader_2_mc();
	this.instance_7.setTransform(525,0);

	this.instance_8 = new lib.preloader_2_mc();
	this.instance_8.setTransform(455,0);

	this.instance_9 = new lib.preloader_2_mc();
	this.instance_9.setTransform(385,0);

	this.instance_10 = new lib.preloader_2_mc();
	this.instance_10.setTransform(315,0);

	this.instance_11 = new lib.preloader_2_mc();
	this.instance_11.setTransform(245,0);

	this.instance_12 = new lib.preloader_2_mc();
	this.instance_12.setTransform(175,0);

	this.instance_13 = new lib.preloader_2_mc();
	this.instance_13.setTransform(105,0);

	this.instance_14 = new lib.preloader_2_mc();
	this.instance_14.setTransform(35,0);

	this.instance_15 = new lib.preloader_2_mc();
	this.instance_15.setTransform(-35,0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-555,-23,1110,46.1);
p.frameBounds = [rect];


(lib.preloader_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.preloader_2_mc();
	this.instance.setTransform(-560,0);

	this.instance_1 = new lib.preloader_2_mc();
	this.instance_1.setTransform(-490,0);

	this.instance_2 = new lib.preloader_2_mc();
	this.instance_2.setTransform(-420,0);

	this.instance_3 = new lib.preloader_2_mc();
	this.instance_3.setTransform(-350,0);

	this.instance_4 = new lib.preloader_2_mc();
	this.instance_4.setTransform(-280,0);

	this.instance_5 = new lib.preloader_2_mc();
	this.instance_5.setTransform(-210,0);

	this.instance_6 = new lib.preloader_2_mc();
	this.instance_6.setTransform(-140,0);

	this.instance_7 = new lib.preloader_2_mc();
	this.instance_7.setTransform(-70,0);

	this.instance_8 = new lib.preloader_2_mc();
	this.instance_8.setTransform(560,0);

	this.instance_9 = new lib.preloader_2_mc();
	this.instance_9.setTransform(490,0);

	this.instance_10 = new lib.preloader_2_mc();
	this.instance_10.setTransform(420,0);

	this.instance_11 = new lib.preloader_2_mc();
	this.instance_11.setTransform(350,0);

	this.instance_12 = new lib.preloader_2_mc();
	this.instance_12.setTransform(280,0);

	this.instance_13 = new lib.preloader_2_mc();
	this.instance_13.setTransform(210,0);

	this.instance_14 = new lib.preloader_2_mc();
	this.instance_14.setTransform(140,0);

	this.instance_15 = new lib.preloader_2_mc();
	this.instance_15.setTransform(70,0);

	this.instance_16 = new lib.preloader_2_mc();
	this.instance_16.setTransform(0,0.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-590,-23,1180,46.1);
p.frameBounds = [rect];


(lib.preloader_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.preloader_4_mc();
	this.instance.setTransform(400,50);
	this.instance.alpha = 0.199;

	this.instance_1 = new lib.preloader_4_mc();
	this.instance_1.setTransform(400,550);
	this.instance_1.alpha = 0.199;

	this.instance_2 = new lib.preloader_3_mc();
	this.instance_2.setTransform(400,500);
	this.instance_2.alpha = 0.148;

	this.instance_3 = new lib.preloader_3_mc();
	this.instance_3.setTransform(400,100);
	this.instance_3.alpha = 0.148;

	this.instance_4 = new lib.preloader_4_mc();
	this.instance_4.setTransform(400,450);
	this.instance_4.alpha = 0.102;

	this.instance_5 = new lib.preloader_4_mc();
	this.instance_5.setTransform(400,150);
	this.instance_5.alpha = 0.102;

	this.instance_6 = new lib.preloader_3_mc();
	this.instance_6.setTransform(400,400);
	this.instance_6.alpha = 0.051;

	this.instance_7 = new lib.preloader_3_mc();
	this.instance_7.setTransform(400,200);
	this.instance_7.alpha = 0.051;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	// graph
	this.instance_8 = new lib.preloader_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.orientation_lock_7_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.orientation_lock_8_mc();
	this.instance.setTransform(60,0);

	this.instance_1 = new lib.orientation_lock_6_mc();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-35,-12,107,24);
p.frameBounds = [rect];


(lib.top6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.top6_img();
	this.instance.setTransform(-178.5,-92.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger();
	this.instance_1.setTransform(1.5,-90.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-178.5,-132.5,366,293);
p.frameBounds = [rect];


(lib.top5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.top5_img();
	this.instance.setTransform(-183.5,-103.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger();
	this.instance_1.setTransform(1.5,-90.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-183.5,-132.5,380,253);
p.frameBounds = [rect];


(lib.top4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.top4_img();
	this.instance.setTransform(-169.5,-81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger();
	this.instance_1.setTransform(1.5,-90.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-169.5,-132.5,351,252);
p.frameBounds = [rect];


(lib.top3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.top3_img();
	this.instance.setTransform(-175.5,-110.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger();
	this.instance_1.setTransform(1.5,-90.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-175.5,-132.5,358,265);
p.frameBounds = [rect];


(lib.top2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.top2_img();
	this.instance.setTransform(-174.5,-118.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger();
	this.instance_1.setTransform(1.5,-90.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-174.5,-132.5,352,286);
p.frameBounds = [rect];


(lib.top1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.top1_img();
	this.instance.setTransform(-175.5,-88.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger();
	this.instance_1.setTransform(1.5,-90.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-175.5,-132.5,351,265);
p.frameBounds = [rect];


(lib.top_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.top6();
	this.instance.setTransform(-1.5,132.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(35,35,45,0.008)").s().p("AyPXPIrB0kIG6ydISsnoIGugHIRTIUII6RdIrzVSg");
	this.shape.setTransform(1.3,142.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-186.1,-8.1,374.8,301.3);
p.frameBounds = [rect];


(lib.top_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.top5();
	this.instance.setTransform(-1.5,132.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(35,35,45,0.008)").s().p("A6CUmIkbjxIA8nmIYj90IKiACIWrfrICPGKIlxDUg");
	this.shape.setTransform(6.5,125.1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-188.6,-6.8,390.1,263.8);
p.frameBounds = [rect];


(lib.top_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.top4();
	this.instance.setTransform(-1,132.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(35,35,45,0.008)").s().p("AwkT3IrVxPIRh21IT+gDISUWOIrmSTg");
	this.shape.setTransform(4.7,123.3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-173.9,-6.5,357.4,259.6);
p.frameBounds = [rect];


(lib.top_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.top3();
	this.instance.setTransform(-1.5,132.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(35,35,45,0.008)").s().p("A8xH8IXJ9KIMUgCIWGc/InXNbMgrAAAHg");
	this.shape.setTransform(3.5,129.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-180.8,-6.4,368.6,272.3);
p.frameBounds = [rect];


(lib.top_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.top2();
	this.instance.setTransform(-2.5,132.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(35,35,45,0.008)").s().p("A7oF5IYv80IF3gBIYrdAIlkQCMgrlAA3g");
	this.shape.setTransform(-0.4,138.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-177.3,-8.4,354,294.4);
p.frameBounds = [rect];


(lib.top_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.top1();
	this.instance.setTransform(-1,132.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(35,35,45,0.008)").s().p("AzQVSIoktvIVS9QILHAAIXQeDIn6NYg");
	this.shape.setTransform(0.5,131);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-177.7,-8,356.3,278.2);
p.frameBounds = [rect];


(lib.title_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		устанавливаем рус. или англ. название
		https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes
		*/
		this.stop();
		this.body_mc.gotoAndStop(0);
		var lang_str = window.navigator.language || navigator.userLanguage;
		lang_str = lang_str.split("-")[0].toLowerCase();
		if ((lang_str == "ru") || (lang_str == "uk") || (lang_str == "be"))
		{
			this.body_mc.gotoAndStop("ru");
		}
		else if (lang_str == "de")
		{
			this.body_mc.gotoAndStop("de");
		}
		else if (lang_str == "fr")
		{
			this.body_mc.gotoAndStop("fr");
		}
		else if (lang_str == "es")
		{
			this.body_mc.gotoAndStop("es");
		}
		else if (lang_str == "pt")
		{
			this.body_mc.gotoAndStop("pt");
		}
		else if (lang_str == "tr")
		{
			this.body_mc.gotoAndStop("tr");
		}
		else if (lang_str == "ja")
		{
			this.body_mc.gotoAndStop("ja");
		}
		else
		{
			this.body_mc.gotoAndStop("en");
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.body_title_mc();
	this.body_mc.setTransform(-0.5,-0.5,1,1,0,0,0,-0.5,-0.5);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-113,400,225);
p.frameBounds = [rect];


(lib.title_filter_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		устанавливаем рус. или англ. название
		*/
		this.stop();
		this.body_mc.gotoAndStop(0);
		var lang_str = window.navigator.language || navigator.userLanguage;
		lang_str = lang_str.split("-")[0].toLowerCase();
		if((lang_str == "ru") || (lang_str == "uk") || (lang_str == "be"))
		{
			this.body_mc.gotoAndStop(1);
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.title_filter_body_mc();
	this.body_mc.setTransform(0,0,1,1,0,0,0,-0.5,-0.5);
	this.body_mc.alpha = 0.801;

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-99.5,-19.5,200,40);
p.frameBounds = [rect];


(lib.title_filter_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		устанавливаем рус. или англ. название
		*/
		this.stop();
		this.body_mc.gotoAndStop(0);
		var lang_str = window.navigator.language || navigator.userLanguage;
		lang_str = lang_str.split("-")[0].toLowerCase();
		if((lang_str == "ru") || (lang_str == "uk") || (lang_str == "be"))
		{
			this.body_mc.gotoAndStop(1);
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.title_filter_body_3_mc();
	this.body_mc.setTransform(0,0,1,1,0,0,0,-0.5,-0.5);
	this.body_mc.alpha = 0.801;

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(1.5,1.5,228,38);
p.frameBounds = [rect];


(lib.title_filter_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		устанавливаем рус. или англ. название
		*/
		this.stop();
		this.body_mc.gotoAndStop(0);
		var lang_str = window.navigator.language || navigator.userLanguage;
		lang_str = lang_str.split("-")[0].toLowerCase();
		if((lang_str == "ru") || (lang_str == "uk") || (lang_str == "be"))
		{
			this.body_mc.gotoAndStop(1);
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.title_filter_body_2_mc();
	this.body_mc.setTransform(0,0,1,1,0,0,0,-0.5,-0.5);
	this.body_mc.alpha = 0.801;

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0.5,0.5,240,40);
p.frameBounds = [rect];


(lib.title_filter_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		устанавливаем рус. или англ. название
		*/
		this.stop();
		this.body_mc.gotoAndStop(0);
		var lang_str = window.navigator.language || navigator.userLanguage;
		lang_str = lang_str.split("-")[0].toLowerCase();
		if((lang_str == "ru") || (lang_str == "uk") || (lang_str == "be"))
		{
			this.body_mc.gotoAndStop(1);
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.title_filter_body_1_mc();
	this.body_mc.setTransform(0,0,1,1,0,0,0,-0.5,-0.5);
	this.body_mc.alpha = 0.801;

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(1.5,1.5,228,38);
p.frameBounds = [rect];


(lib.title_filter_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		устанавливаем рус. или англ. название
		*/
		this.stop();
		this.body_mc.gotoAndStop(0);
		var lang_str = window.navigator.language || navigator.userLanguage;
		lang_str = lang_str.split("-")[0].toLowerCase();
		if((lang_str == "ru") || (lang_str == "uk") || (lang_str == "be"))
		{
			this.body_mc.gotoAndStop(1);
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.title_filter_body_0_mc();
	this.body_mc.setTransform(0,0,1,1,0,0,0,-0.5,-0.5);
	this.body_mc.alpha = 0.801;

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(1.5,1.5,228,38);
p.frameBounds = [rect];


(lib.semicircular_arrow_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// checkpoints
	this.checkpoint_3 = new lib.checkpoint_mc();
	this.checkpoint_3.setTransform(28,-62,1,1,-45);
	this.checkpoint_3.alpha = 0.012;

	this.checkpoint_1 = new lib.checkpoint_mc();
	this.checkpoint_1.setTransform(-100,40,1,1,-45);
	this.checkpoint_1.alpha = 0.012;

	this.checkpoint_2 = new lib.checkpoint_mc();
	this.checkpoint_2.setTransform(-70,-45,1,1,-45);
	this.checkpoint_2.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.checkpoint_2},{t:this.checkpoint_1},{t:this.checkpoint_3}]}).wait(1));

	// graph
	this.instance = new lib.semicircular_arrow_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.round_arrow_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// checkpoints
	this.checkpoint_3 = new lib.checkpoint_mc();
	this.checkpoint_3.setTransform(-20,-80);
	this.checkpoint_3.alpha = 0.012;

	this.checkpoint_1 = new lib.checkpoint_mc();
	this.checkpoint_1.setTransform(-20,80);
	this.checkpoint_1.alpha = 0.012;

	this.checkpoint_2 = new lib.checkpoint_mc();
	this.checkpoint_2.setTransform(-80,0,1,1,-90);
	this.checkpoint_2.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.checkpoint_2},{t:this.checkpoint_1},{t:this.checkpoint_3}]}).wait(1));

	// graph
	this.instance = new lib.round_arrow_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-180,-180,295,360);
p.frameBounds = [rect];


(lib.pumpkin_decor_back2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 3
	this.instance = new lib.ll1();
	this.instance.setTransform(-19.5,-67);

	this.instance_1 = new lib.ll1();
	this.instance_1.setTransform(15.4,-115.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	// Слой 1
	this.instance_2 = new lib.pumpkin_decor_back2_img();
	this.instance_2.setTransform(-38,-109);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 2
	this.instance_3 = new lib.flame1();
	this.instance_3.setTransform(-23.5,-64,1,1,0,0,180,25.5,28);

	this.instance_4 = new lib.flame1();
	this.instance_4.setTransform(15.4,-116.6,1,1,0,0,0,25.5,28);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_4},{t:this.instance_3}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-99.5,-195.6,194.9,304.7);
p.frameBounds = [rect];


(lib.pumpkin_decor_back_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.pumpkin_decor_back1_img();
	this.instance.setTransform(-171,-182);

	this.instance_1 = new lib.pumpkin_decor_back2();
	this.instance_1.setTransform(-89.5,88);

	this.instance_2 = new lib.pumpkin_decor_back3_img();
	this.instance_2.setTransform(-152.5,-27);

	this.instance_3 = new lib.pumpkin_decor_back4_img();
	this.instance_3.setTransform(-147.5,-33);

	this.instance_4 = new lib.pumpkin_decor_back5_img();
	this.instance_4.setTransform(-145.5,11);

	this.instance_5 = new lib.pumpkin_decor_back6_img();
	this.instance_5.setTransform(-183.5,-106);

	this.instance_6 = new lib.pumpkin_decor_back7_img();
	this.instance_6.setTransform(-142.5,-92);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-171,-182,342,364);
p.frameBounds = [rect, new cjs.Rectangle(-189,-107.6,194.9,304.7), new cjs.Rectangle(-152.5,-27,229,246), new cjs.Rectangle(-147.5,-33,224,230), new cjs.Rectangle(-145.5,11,158,205), new cjs.Rectangle(-183.5,-106,316,307), new cjs.Rectangle(-142.5,-92,260,273), null];


(lib.pam_body4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.pumpkin_front_part2();
	this.instance.setTransform(-1.1,-105);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// graph
	this.instance_1 = new lib.pumpkin4_part3();
	this.instance_1.setTransform(-3.1,107.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// graph
	this.instance_2 = new lib.pumpkin4_part7();
	this.instance_2.setTransform(77.9,17.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// graph
	this.instance_3 = new lib.pumpkin4_part5();
	this.instance_3.setTransform(-84.1,17.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// graph
	this.instance_4 = new lib.pumpkin4_part1();
	this.instance_4.setTransform(-0.5,64.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-188,-180.5,375,360.9);
p.frameBounds = [rect];


(lib.pam_body3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.pumpkin_front_part2();
	this.instance.setTransform(-1.1,-104.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// graph
	this.instance_1 = new lib.pumpkin3_part3();
	this.instance_1.setTransform(-6,97.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// graph
	this.instance_2 = new lib.pumpkin3_part4();
	this.instance_2.setTransform(-0.6,66.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// graph
	this.instance_3 = new lib.pumpkin3_part8();
	this.instance_3.setTransform(66.8,-4.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// graph
	this.instance_4 = new lib.pumpkin3_part6();
	this.instance_4.setTransform(-73.6,-3.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// graph
	this.instance_5 = new lib.pumpkin3_part1();
	this.instance_5.setTransform(-0.5,64.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-188,-180.3,375,360.9);
p.frameBounds = [rect];


(lib.pam_body1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.pumpkin_front_part2();
	this.instance.setTransform(-0.6,-104.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// graph
	this.instance_1 = new lib.pumpkin1_part2();
	this.instance_1.setTransform(-5.1,79.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// graph
	this.instance_2 = new lib.pumpkin1_part6();
	this.instance_2.setTransform(74.8,24.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// graph
	this.instance_3 = new lib.pumpkin1_part4();
	this.instance_3.setTransform(-71.5,23.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// graph
	this.instance_4 = new lib.pumpkin1_part1();
	this.instance_4.setTransform(0,64.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-187.5,-180.4,375,360.9);
p.frameBounds = [rect];


(lib.nav_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("ApAECIiygXQA3jcg3j5ICogIIAokCIUVH0I0JH1g");

	// animation
	this.instance = new lib.beam_light_0_mc();
	this.instance.setTransform(-200,0,1,1,30);

	this.instance.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(39).to({x:200},20).wait(41));

	// graph
	this.instance_1 = new lib.body_nav_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(100));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("Ap7J8QkIkHAAl1QAAl0EIkHQEHkIF0AAQF0AAEIEIQEIEHAAF0QAAF1kIEHQkIEIl0AAQl0AAkHkIg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(100));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-90,180.1,180);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.nav_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AkWDmIDTjmIjTjkICKjmIGiHKImiHLg");

	// animation
	this.instance = new lib.beam_light_0_mc();
	this.instance.setTransform(-150,0,1,1,30);

	this.instance.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(39).to({x:-160},0).to({x:160},20).wait(31));

	// graph
	this.instance_1 = new lib.nav_2_img();
	this.instance_1.setTransform(-45,-55);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(90));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBJYIAAyvIODAAIAASvg");
	this.shape.setTransform(2,0);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(90));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-60,92,120);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.lighter = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.flame1();
	this.instance.setTransform(-36.9,-84.2,1,1,60,0,0,25.5,28);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.lighter_img();
	this.instance_1.setTransform(-100,-70.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-100,-108.2,200,178.8);
p.frameBounds = [rect];


(lib.l4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.flame4();
	this.instance.setTransform(5.5,47.5,0.962,0.962,0,0,0,25.5,28);
	this.instance.alpha = 0.5;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(20));

	// Слой 1
	this.instance_1 = new lib.ll4();
	this.instance_1.setTransform(5.5,5.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({scaleX:0.89},4).to({scaleX:1},5).to({scaleY:0.9},5).to({scaleY:1},5).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-74.5,-74.5,160,160);
p.frameBounds = [rect, new cjs.Rectangle(-72.2,-74.5,155.5,160), new cjs.Rectangle(-70,-74.5,151,160), new cjs.Rectangle(-67.7,-74.5,146.5,160), new cjs.Rectangle(-65.5,-74.5,142,160), new cjs.Rectangle(-67.2,-74.5,145.6,160), new cjs.Rectangle(-69,-74.5,149.2,160), new cjs.Rectangle(-70.8,-74.5,152.8,160), new cjs.Rectangle(-72.6,-74.5,156.4,160), new cjs.Rectangle(-74.5,-74.5,160,160), new cjs.Rectangle(-74.5,-72.8,160,156.8), new cjs.Rectangle(-74.5,-71.2,160,153.6), new cjs.Rectangle(-74.5,-69.7,160,150.4), new cjs.Rectangle(-74.5,-68,160,147.2), new cjs.Rectangle(-74.5,-66.5,160,144), new cjs.Rectangle(-74.5,-68,160,147.2), new cjs.Rectangle(-74.5,-69.6,160,150.4), new cjs.Rectangle(-74.5,-71.2,160,153.6), new cjs.Rectangle(-74.5,-72.8,160,156.8), new cjs.Rectangle(-74.5,-74.5,160,160)];


(lib.l3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.flame3();
	this.instance.setTransform(5.5,47.5,0.962,0.962,0,0,0,25.5,28);
	this.instance.alpha = 0.5;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(20));

	// Слой 1
	this.instance_1 = new lib.ll3();
	this.instance_1.setTransform(5.5,5.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({scaleX:0.89},4).to({scaleX:1},5).to({scaleY:0.9},5).to({scaleY:1},5).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-74.5,-74.5,160,160);
p.frameBounds = [rect, new cjs.Rectangle(-72.2,-74.5,155.5,160), new cjs.Rectangle(-70,-74.5,151,160), new cjs.Rectangle(-67.7,-74.5,146.5,160), new cjs.Rectangle(-65.5,-74.5,142,160), new cjs.Rectangle(-67.2,-74.5,145.6,160), new cjs.Rectangle(-69,-74.5,149.2,160), new cjs.Rectangle(-70.8,-74.5,152.8,160), new cjs.Rectangle(-72.6,-74.5,156.4,160), new cjs.Rectangle(-74.5,-74.5,160,160), new cjs.Rectangle(-74.5,-72.8,160,156.8), new cjs.Rectangle(-74.5,-71.2,160,153.6), new cjs.Rectangle(-74.5,-69.7,160,150.4), new cjs.Rectangle(-74.5,-68,160,147.2), new cjs.Rectangle(-74.5,-66.5,160,144), new cjs.Rectangle(-74.5,-68,160,147.2), new cjs.Rectangle(-74.5,-69.6,160,150.4), new cjs.Rectangle(-74.5,-71.2,160,153.6), new cjs.Rectangle(-74.5,-72.8,160,156.8), new cjs.Rectangle(-74.5,-74.5,160,160)];


(lib.l2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.flame2();
	this.instance.setTransform(5.5,47.5,0.962,0.962,0,0,0,25.5,28);
	this.instance.alpha = 0.5;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(20));

	// Слой 1
	this.instance_1 = new lib.ll2();
	this.instance_1.setTransform(5.5,5.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({scaleX:0.89},4).to({scaleX:1},5).to({scaleY:0.9},5).to({scaleY:1},5).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-74.5,-74.5,160,160);
p.frameBounds = [rect, new cjs.Rectangle(-72.2,-74.5,155.5,160), new cjs.Rectangle(-70,-74.5,151,160), new cjs.Rectangle(-67.7,-74.5,146.5,160), new cjs.Rectangle(-65.5,-74.5,142,160), new cjs.Rectangle(-67.2,-74.5,145.6,160), new cjs.Rectangle(-69,-74.5,149.2,160), new cjs.Rectangle(-70.8,-74.5,152.8,160), new cjs.Rectangle(-72.6,-74.5,156.4,160), new cjs.Rectangle(-74.5,-74.5,160,160), new cjs.Rectangle(-74.5,-72.8,160,156.8), new cjs.Rectangle(-74.5,-71.2,160,153.6), new cjs.Rectangle(-74.5,-69.7,160,150.4), new cjs.Rectangle(-74.5,-68,160,147.2), new cjs.Rectangle(-74.5,-66.5,160,144), new cjs.Rectangle(-74.5,-68,160,147.2), new cjs.Rectangle(-74.5,-69.6,160,150.4), new cjs.Rectangle(-74.5,-71.2,160,153.6), new cjs.Rectangle(-74.5,-72.8,160,156.8), new cjs.Rectangle(-74.5,-74.5,160,160)];


(lib.l1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.flame1();
	this.instance.setTransform(5.5,47.5,0.962,0.962,0,0,0,25.5,28);
	this.instance.alpha = 0.5;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(20));

	// Слой 1
	this.instance_1 = new lib.ll1();
	this.instance_1.setTransform(5.5,5.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({scaleX:0.89},4).to({scaleX:1},5).to({scaleY:0.9},5).to({scaleY:1},5).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-74.5,-74.5,160,160);
p.frameBounds = [rect, new cjs.Rectangle(-72.2,-74.5,155.5,160), new cjs.Rectangle(-70,-74.5,151,160), new cjs.Rectangle(-67.7,-74.5,146.5,160), new cjs.Rectangle(-65.5,-74.5,142,160), new cjs.Rectangle(-67.2,-74.5,145.6,160), new cjs.Rectangle(-69,-74.5,149.2,160), new cjs.Rectangle(-70.8,-74.5,152.8,160), new cjs.Rectangle(-72.6,-74.5,156.4,160), new cjs.Rectangle(-74.5,-74.5,160,160), new cjs.Rectangle(-74.5,-72.8,160,156.8), new cjs.Rectangle(-74.5,-71.2,160,153.6), new cjs.Rectangle(-74.5,-69.7,160,150.4), new cjs.Rectangle(-74.5,-68,160,147.2), new cjs.Rectangle(-74.5,-66.5,160,144), new cjs.Rectangle(-74.5,-68,160,147.2), new cjs.Rectangle(-74.5,-69.6,160,150.4), new cjs.Rectangle(-74.5,-71.2,160,153.6), new cjs.Rectangle(-74.5,-72.8,160,156.8), new cjs.Rectangle(-74.5,-74.5,160,160)];


(lib.hint_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.hint_2_mc();
	this.instance.setTransform(-59.6,-12.6,1,1,-55.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:-33.5,x:-36.6,y:-31.6},7).to({rotation:0,x:-0.6,y:-40.6},7).to({rotation:42.2,x:31.4,y:-30.6},8).to({rotation:65.5,x:46.4,y:-15.6},7).to({rotation:42.2,x:31.4,y:-30.6},8).to({rotation:0,x:-0.6,y:-40.6},7).to({rotation:-33.5,x:-36.6,y:-31.6},8).to({rotation:-55.9,x:-59.6,y:-12.6},7).wait(1));

	// graph
	this.instance_1 = new lib.hint_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(60));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-120.5,-80,230.5,160);
p.frameBounds = [rect, new cjs.Rectangle(-116.9,-80,226.9,160), new cjs.Rectangle(-113.3,-80,223.3,160), new cjs.Rectangle(-110,-80,220,160), new cjs.Rectangle(-110,-83.2,220,163.3), new cjs.Rectangle(-110,-86.5,220,166.5), new cjs.Rectangle(-110,-89.5,220,169.6), new cjs.Rectangle(-110,-92.5,220,172.6), new cjs.Rectangle(-110,-93.5,220,173.6), new cjs.Rectangle(-110,-94.2,220,174.2), new cjs.Rectangle(-110,-94.5,220,174.6), new cjs.Rectangle(-110,-94.3,220,174.4), new cjs.Rectangle(-110,-93.9,220,173.9), new cjs.Rectangle(-110,-92.9,220,173), new cjs.Rectangle(-110,-91.7,220,171.8), new cjs.Rectangle(-110,-93.2,220,173.3), new cjs.Rectangle(-110,-94.3,220,174.4), new cjs.Rectangle(-110,-94.9,220,175), new cjs.Rectangle(-110,-95.1,220,175.1), new cjs.Rectangle(-110,-94.7,220,174.8), new cjs.Rectangle(-110,-93.8,220,173.9), new cjs.Rectangle(-110,-92.4,220,172.5), new cjs.Rectangle(-110,-90.6,220,170.7), new cjs.Rectangle(-110,-87.7,220,167.8), new cjs.Rectangle(-110,-84.8,220,164.8), new cjs.Rectangle(-110,-81.5,220,161.5), rect=new cjs.Rectangle(-110,-80,220,160), rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-110,-82.7,220,162.7), new cjs.Rectangle(-110,-85.4,220,165.5), new cjs.Rectangle(-110,-88.1,220,168.1), new cjs.Rectangle(-110,-90.6,220,170.7), new cjs.Rectangle(-110,-92.7,220,172.8), new cjs.Rectangle(-110,-94.2,220,174.2), new cjs.Rectangle(-110,-95,220,175), new cjs.Rectangle(-110,-95.1,220,175.1), new cjs.Rectangle(-110,-94.6,220,174.6), new cjs.Rectangle(-110,-93.4,220,173.5), new cjs.Rectangle(-110,-91.7,220,171.8), new cjs.Rectangle(-110,-92.8,220,172.8), new cjs.Rectangle(-110,-93.6,220,173.7), new cjs.Rectangle(-110,-94.3,220,174.3), rect=new cjs.Rectangle(-110,-94.4,220,174.5), rect, new cjs.Rectangle(-110,-94.1,220,174.2), new cjs.Rectangle(-110,-93.4,220,173.4), new cjs.Rectangle(-110,-92.5,220,172.6), new cjs.Rectangle(-110,-89.5,220,169.6), new cjs.Rectangle(-110,-86.5,220,166.6), new cjs.Rectangle(-110,-83.3,220,163.3), new cjs.Rectangle(-110,-80,220,160), new cjs.Rectangle(-113.3,-80,223.4,160), new cjs.Rectangle(-117,-80,227,160), new cjs.Rectangle(-120.5,-80,230.5,160)];


(lib.harley_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// glasses
	this.glasses = new lib.glasses_all();
	this.glasses.setTransform(0.5,-242);

	this.timeline.addTween(cjs.Tween.get(this.glasses).wait(1));

	// earrings
	this.earrings = new lib.earrings_all();
	this.earrings.setTransform(-45.5,-206.5);

	this.timeline.addTween(cjs.Tween.get(this.earrings).wait(1));

	// fringe
	this.fringe = new lib.fringe_all();
	this.fringe.setTransform(-3.5,-246);

	this.timeline.addTween(cjs.Tween.get(this.fringe).wait(1));

	// body
	this.instance = new lib.head0_img();
	this.instance.setTransform(-59,-333);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// top
	this.top = new lib.top_all();
	this.top.setTransform(-0.5,-1);

	this.timeline.addTween(cjs.Tween.get(this.top).wait(1));

	// bottom
	this.bottom = new lib.bottom_all();
	this.bottom.setTransform(-5.7,115.5);

	this.timeline.addTween(cjs.Tween.get(this.bottom).wait(1));

	// body
	this.instance_1 = new lib.hero_dressup_body_img();
	this.instance_1.setTransform(-174,-228.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// hair
	this.hair = new lib.hair_all();
	this.hair.setTransform(-3.5,-246);

	this.timeline.addTween(cjs.Tween.get(this.hair).wait(1));

	// topSecond
	this.topSecond = new lib.top_back_all();
	this.topSecond.setTransform(0.5,-37);

	this.timeline.addTween(cjs.Tween.get(this.topSecond).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-175.5,-341,351,569.5);
p.frameBounds = [rect];


(lib.harley_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.head();
	this.instance.setTransform(-25.5,-234.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hero_img();
	this.instance_1.setTransform(-168,-224.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-168,-329.5,336,554);
p.frameBounds = [rect];


(lib.glasses_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0,0,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.filters_exit_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.filters_body_exit_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.9,scaleY:0.9},19).to({scaleX:1,scaleY:1},30).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-25,90,50);
p.frameBounds = [rect, new cjs.Rectangle(-44.7,-24.8,89.6,49.8), new cjs.Rectangle(-44.5,-24.7,89.1,49.5), new cjs.Rectangle(-44.2,-24.6,88.6,49.2), new cjs.Rectangle(-44,-24.4,88.1,49), new cjs.Rectangle(-43.8,-24.3,87.7,48.7), new cjs.Rectangle(-43.5,-24.2,87.2,48.4), new cjs.Rectangle(-43.3,-24,86.7,48.2), new cjs.Rectangle(-43.1,-23.9,86.2,47.9), new cjs.Rectangle(-42.8,-23.8,85.8,47.7), new cjs.Rectangle(-42.6,-23.6,85.3,47.3), new cjs.Rectangle(-42.3,-23.5,84.8,47.1), new cjs.Rectangle(-42.1,-23.4,84.3,46.8), new cjs.Rectangle(-41.9,-23.2,83.9,46.6), new cjs.Rectangle(-41.6,-23.1,83.4,46.3), new cjs.Rectangle(-41.4,-23,82.9,46.1), new cjs.Rectangle(-41.2,-22.8,82.4,45.8), new cjs.Rectangle(-40.9,-22.7,82,45.6), new cjs.Rectangle(-40.7,-22.6,81.5,45.3), new cjs.Rectangle(-40.5,-22.5,81,45), new cjs.Rectangle(-40.6,-22.5,81.3,45.2), new cjs.Rectangle(-40.7,-22.6,81.6,45.3), new cjs.Rectangle(-40.9,-22.7,81.9,45.5), new cjs.Rectangle(-41,-22.8,82.2,45.7), new cjs.Rectangle(-41.2,-22.9,82.5,45.8), new cjs.Rectangle(-41.3,-22.9,82.8,46), new cjs.Rectangle(-41.5,-23,83.1,46.2), new cjs.Rectangle(-41.6,-23.1,83.4,46.3), new cjs.Rectangle(-41.8,-23.2,83.7,46.5), new cjs.Rectangle(-41.9,-23.3,84,46.7), new cjs.Rectangle(-42.1,-23.4,84.3,46.8), new cjs.Rectangle(-42.2,-23.4,84.6,47), new cjs.Rectangle(-42.4,-23.5,84.9,47.2), new cjs.Rectangle(-42.5,-23.6,85.2,47.3), new cjs.Rectangle(-42.7,-23.7,85.5,47.5), new cjs.Rectangle(-42.8,-23.8,85.8,47.7), new cjs.Rectangle(-43,-23.9,86.1,47.8), new cjs.Rectangle(-43.1,-23.9,86.4,48), new cjs.Rectangle(-43.3,-24,86.7,48.2), new cjs.Rectangle(-43.4,-24.1,87,48.3), new cjs.Rectangle(-43.6,-24.2,87.3,48.5), new cjs.Rectangle(-43.7,-24.3,87.6,48.7), new cjs.Rectangle(-43.9,-24.4,87.9,48.8), new cjs.Rectangle(-44,-24.4,88.2,49), new cjs.Rectangle(-44.2,-24.5,88.5,49.2), new cjs.Rectangle(-44.3,-24.6,88.8,49.3), new cjs.Rectangle(-44.5,-24.7,89.1,49.5), new cjs.Rectangle(-44.6,-24.8,89.4,49.7), new cjs.Rectangle(-44.8,-24.9,89.7,49.8), new cjs.Rectangle(-45,-25,90,50)];


(lib.earrings_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0,0,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.dressupPanel_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// categories
	this.accessory = new lib.category_5_mc();
	this.accessory.setTransform(246,0);

	this.candle = new lib.category_4_mc();
	this.candle.setTransform(123,0);

	this.behind = new lib.category_3_mc();

	this.headdress = new lib.category_2_mc();
	this.headdress.setTransform(-123,0);

	this.foreground = new lib.category_1_mc();
	this.foreground.setTransform(-246,0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.foreground},{t:this.headdress},{t:this.behind},{t:this.candle},{t:this.accessory}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-304,-58,611.5,119.5);
p.frameBounds = [rect];


(lib.corner_filters_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// title
	this.instance = new lib.title_filter_mc();
	this.instance.setTransform(14.9,-14.7,1,1,45,0,0,0.6,0.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.corner_filters_img();
	this.instance_1.setTransform(-90,-90);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-99.3,189.4,189.3);
p.frameBounds = [rect];


(lib.check_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_7 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(7).call(this.frame_7).wait(1));

	// animation
	this.instance = new lib.check_1_mc();
	this.instance.alpha = 0.012;

	this.instance_1 = new lib.check_7_img();
	this.instance_1.setTransform(-60,-60);

	this.instance_2 = new lib.check_6_img();
	this.instance_2.setTransform(-60,-60);

	this.instance_3 = new lib.check_5_img();
	this.instance_3.setTransform(-60,-60);

	this.instance_4 = new lib.check_4_img();
	this.instance_4.setTransform(-60,-60);

	this.instance_5 = new lib.check_3_img();
	this.instance_5.setTransform(-60,-60);

	this.instance_6 = new lib.check_2_img();
	this.instance_6.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance,p:{alpha:0.012}}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance,p:{alpha:1}}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect];


(lib.candle2_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.fitil_img();
	this.instance.setTransform(-4,-69);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 3
	this.instance_1 = new lib.flame1();
	this.instance_1.setTransform(-1,-77.5,1,1,0,0,0,25.5,28);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 1
	this.instance_2 = new lib.candle2_img();
	this.instance_2.setTransform(-32.5,-48.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-32.5,-105.5,65,154);
p.frameBounds = [rect];


(lib.bottom6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.bottom6_img();
	this.instance.setTransform(-92,-79.5,0.9,0.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger();
	this.instance_1.setTransform(1.5,-90.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-92,-132.5,190.8,249.2);
p.frameBounds = [rect];


(lib.bottom5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.bottom5_img();
	this.instance.setTransform(-92,-75.5,0.9,0.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger();
	this.instance_1.setTransform(1.5,-90.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-92,-132.5,191.7,254.1);
p.frameBounds = [rect];


(lib.bottom4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.bottom4_img();
	this.instance.setTransform(-138,-88.5,0.9,0.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger();
	this.instance_1.setTransform(1.5,-90.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-138,-132.5,283.5,229.4);
p.frameBounds = [rect];


(lib.bottom3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.bottom3_img();
	this.instance.setTransform(-97,-82.5,0.9,0.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger();
	this.instance_1.setTransform(1.5,-90.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-97,-132.5,198.9,255.2);
p.frameBounds = [rect];


(lib.bottom2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.bottom2_img();
	this.instance.setTransform(-118,-85.5,0.9,0.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger();
	this.instance_1.setTransform(1.5,-90.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-118,-132.5,238.5,254.9);
p.frameBounds = [rect];


(lib.bottom1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.bottom1_img();
	this.instance.setTransform(-103,-82.5,0.9,0.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger();
	this.instance_1.setTransform(1.5,-90.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-103,-132.5,203.4,252.5);
p.frameBounds = [rect];


(lib.bottom_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.bottom6();
	this.instance.setTransform(-1.4,132.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(35,35,45,0.008)").s().p("AwNFvIAJrRIM+wIIF3gDIMqQSIAzHyImBTSI09AFg");
	this.shape.setTransform(1.6,128.7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-102.2,-10.4,207.7,278.2);
p.frameBounds = [rect];


(lib.bottom_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.bottom5();
	this.instance.setTransform(-0.8,132.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(35,35,45,0.008)").s().p("AtpVUIiq3TIKTztIMXAAIJ9T7IkhXdg");
	this.shape.setTransform(2.8,129.9);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-101.6,-9,208.9,277.8);
p.frameBounds = [rect];


(lib.bottom_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.bottom4();
	this.instance.setTransform(-1.7,132.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(35,35,45,0.008)").s().p("A24PcIgYp9IUA44IHNABITUYvIAAH6InPEmI5+Bjg");
	this.shape.setTransform(2,114.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-146.9,-9.7,298,248.5);
p.frameBounds = [rect];


(lib.bottom_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.bottom3();
	this.instance.setTransform(-1.4,132.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(35,35,45,0.008)").s().p("Au6WRIh+6RINsyQIIQgKIL1V6IloW7g");
	this.shape.setTransform(0.1,127.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-108,-16,216.4,287.2);
p.frameBounds = [rect];


(lib.bottom_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.bottom2();
	this.instance.setTransform(-1.2,132.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(35,35,45,0.008)").s().p("AzTVcICB+GINttFIIqgCINjVLIAsWYg");
	this.shape.setTransform(-1.3,132);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-124.9,-7.4,247.3,278.9);
p.frameBounds = [rect];


(lib.bottom_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.bottom1();
	this.instance.setTransform(-0.7,132.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(35,35,45,0.008)").s().p("AvZVlIgf5KIKayCIJ8gEILbR9IgPZag");
	this.shape.setTransform(3.2,128.9);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-103.7,-9.9,208.6,277.7);
p.frameBounds = [rect];


(lib.body_hint_filter_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{"en":0,"ru":1,"de":2,"fr":3,"es":4,"pt":5});

	// graph
	this.instance = new lib.hint_filter_en_img();
	this.instance.setTransform(-90,-30);

	this.instance_1 = new lib.hint_filter_ru_img();
	this.instance_1.setTransform(-90,-30);

	this.instance_2 = new lib.hint_filter_de_img();
	this.instance_2.setTransform(-90,-30);

	this.instance_3 = new lib.hint_filter_fr_img();
	this.instance_3.setTransform(-90,-30);

	this.instance_4 = new lib.hint_filter_es_img();
	this.instance_4.setTransform(-90,-30);

	this.instance_5 = new lib.hint_filter_pt_img();
	this.instance_5.setTransform(-90,-30);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).wait(1));

	// decor
	this.instance_6 = new lib.hint_filter_arrow_mc();
	this.instance_6.setTransform(60,60);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(6));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-30,210,150);
p.frameBounds = [rect, rect, rect, rect, rect, rect];


(lib.arrow_18_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.arrow_17_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.round_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-180,-180,295,360);
p.frameBounds = [rect];


(lib.arrow_16_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.round_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-180,-180,295,360);
p.frameBounds = [rect];


(lib.arrow_15_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.arrow_14_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.arrow_13_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.round_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-180,-180,295,360);
p.frameBounds = [rect];


(lib.arrow_12_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.round_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-180,-180,295,360);
p.frameBounds = [rect];


(lib.arrow_11_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.round_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-180,-180,295,360);
p.frameBounds = [rect];


(lib.arrow_10_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.arrow_9_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.arrow_8_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.arrow_7_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.round_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-180,-180,295,360);
p.frameBounds = [rect];


(lib.arrow_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.round_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-180,-180,295,360);
p.frameBounds = [rect];


(lib.arrow_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.arrow_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.arrow_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.round_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-180,-180,295,360);
p.frameBounds = [rect];


(lib.arrow_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.round_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-180,-180,295,360);
p.frameBounds = [rect];


(lib.arrow_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.animation4_23 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// тыква верх
	this.instance = new lib.pumpkin_front_part2();
	this.instance.setTransform(-67.2,-212.8,1,1,-5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:0,x:-10.1,y:-163.8},9).wait(1));

	// рот2
	this.instance_1 = new lib.pumpkin4_part3();
	this.instance_1.setTransform(-12.1,49);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(10));

	// глаз1_1
	this.instance_2 = new lib.pumpkin4_part7();
	this.instance_2.setTransform(68.9,-41.5);

	this.instance_3 = new lib.pumpkin4_part5();
	this.instance_3.setTransform(-93.1,-41);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3},{t:this.instance_2}]}).wait(10));

	// тыква вырезан
	this.instance_4 = new lib.pumpkin4_part1();
	this.instance_4.setTransform(-9.5,5.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(10));

	// Слой 2
	this.instance_5 = new lib.l1();
	this.instance_5.setTransform(-12.5,4.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(10));

	// свет в тыкве
	this.instance_6 = new lib.pumpkin_light1();
	this.instance_6.setTransform(-9.2,5.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(10));

	// свеча
	this.instance_7 = new lib.candle2_1();
	this.instance_7.setTransform(-8.5,66.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(10));

	// тыква зад
	this.instance_8 = new lib.pumpkin_back();
	this.instance_8.setTransform(-9.5,5.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(10));

	// стол
	this.instance_9 = new lib.table_2_img();
	this.instance_9.setTransform(-346,50.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-346,-300.6,699,601.1);
p.frameBounds = [rect, new cjs.Rectangle(-346,-293.5,699,594), new cjs.Rectangle(-346,-286.8,699,587.3), new cjs.Rectangle(-346,-280.2,699,580.7), new cjs.Rectangle(-346,-273.4,699,573.9), new cjs.Rectangle(-346,-266.3,699,566.8), new cjs.Rectangle(-346,-259.6,699,560.1), new cjs.Rectangle(-346,-252.8,699,553.3), new cjs.Rectangle(-346,-246.1,699,546.6), new cjs.Rectangle(-346,-239.3,699,539.8)];


(lib.animation4_21 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// рот2
	this.instance = new lib.pumpkin4_part3();
	this.instance.setTransform(-12.1,49);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(10));

	// глаз1_1
	this.instance_1 = new lib.pumpkin4_part7();
	this.instance_1.setTransform(68.9,-41.5);

	this.instance_2 = new lib.pumpkin4_part5();
	this.instance_2.setTransform(-93.1,-41);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1}]}).wait(10));

	// тыква вырезан
	this.instance_3 = new lib.pumpkin4_part1();
	this.instance_3.setTransform(-9.5,5.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(10));

	// Слой 2
	this.instance_4 = new lib.l1();
	this.instance_4.setTransform(-12.5,4.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(10));

	// свет в тыкве
	this.instance_5 = new lib.pumpkin_light1();
	this.instance_5.setTransform(-9.2,5.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(10));

	// свеча
	this.instance_6 = new lib.candle2_1();
	this.instance_6.setTransform(-8.5,66.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(10));

	// тыква зад
	this.instance_7 = new lib.pumpkin_back();
	this.instance_7.setTransform(-9.5,5.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(10));

	// тыква верх
	this.instance_8 = new lib.pumpkin_front_part2();
	this.instance_8.setTransform(-67.2,-0.8,1,1,-5);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).to({y:-212.8},9).wait(1));

	// стол
	this.instance_9 = new lib.table_2_img();
	this.instance_9.setTransform(-346,50.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-346,-110.4,699,410.9);
p.frameBounds = [rect, new cjs.Rectangle(-346,-111.7,699,412.2), new cjs.Rectangle(-346,-135.3,699,435.8), new cjs.Rectangle(-346,-158.8,699,459.3), new cjs.Rectangle(-346,-182.4,699,482.9), new cjs.Rectangle(-346,-206,699,506.5), new cjs.Rectangle(-346,-229.5,699,530), new cjs.Rectangle(-346,-253.1,699,553.6), new cjs.Rectangle(-346,-276.6,699,577.1), new cjs.Rectangle(-346,-300.6,699,601.1)];


(lib.animation4_19 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_72 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(72).call(this.frame_72).wait(1));

	// рот2
	this.instance = new lib.pumpkin4_part3();
	this.instance.setTransform(-12.1,49);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(73));

	// глаз1_1
	this.instance_1 = new lib.pumpkin4_part7();
	this.instance_1.setTransform(68.9,-41.5);

	this.instance_2 = new lib.pumpkin4_part5();
	this.instance_2.setTransform(-93.1,-41);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1}]}).wait(73));

	// тыква вырезан
	this.instance_3 = new lib.pumpkin4_part1();
	this.instance_3.setTransform(-9.5,5.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(73));

	// свеча
	this.instance_4 = new lib.lighter();
	this.instance_4.setTransform(411.5,-139.5);
	this.instance_4.alpha = 0.012;
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(8).to({_off:false},0).to({rotation:-60,x:77.5,y:-255.5,alpha:1},22).wait(15).to({rotation:0,x:411.5,y:-139.5,alpha:0.012},11).to({_off:true},1).wait(16));

	// Слой 2
	this.instance_5 = new lib.l1();
	this.instance_5.setTransform(-12.5,4.6);
	this.instance_5._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(61).to({_off:false},0).wait(12));

	// свет в тыкве
	this.instance_6 = new lib.pumpkin_light1();
	this.instance_6.setTransform(-9.2,5.8);
	this.instance_6.alpha = 0.012;
	this.instance_6._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(53).to({_off:false},0).to({alpha:1},8).wait(12));

	// свеча
	this.instance_7 = new lib.candle2();
	this.instance_7.setTransform(-233.5,38.5);

	this.instance_8 = new lib.candle2_1();
	this.instance_8.setTransform(-18.5,-183.5);
	this.instance_8._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).to({x:-222.5,y:-199.5},8).to({_off:true,x:-18.5,y:-183.5},22).wait(43));
	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(8).to({_off:false},22).wait(15).to({x:-8.5,y:66.5},12).wait(16));

	// тыква зад
	this.instance_9 = new lib.pumpkin_back();
	this.instance_9.setTransform(-9.5,5.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(73));

	// тыква верх
	this.instance_10 = new lib.pumpkin_front_part2();
	this.instance_10.setTransform(-67.2,-0.8,1,1,-5);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(73));

	// стол
	this.instance_11 = new lib.table_2_img();
	this.instance_11.setTransform(-346,50.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(73));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-346,-110.4,699,410.9);
p.frameBounds = [rect, rect, rect, new cjs.Rectangle(-346,-119.8,699,420.3), new cjs.Rectangle(-346,-149.6,699,450.1), new cjs.Rectangle(-346,-179.3,699,479.8), new cjs.Rectangle(-346,-209.1,699,509.6), new cjs.Rectangle(-346,-238.8,699,539.3), new cjs.Rectangle(-346,-268.6,857.5,569.1), new cjs.Rectangle(-346,-267.8,845.3,568.3), new cjs.Rectangle(-346,-267.1,833.2,567.6), new cjs.Rectangle(-346,-266.4,820.8,566.8), new cjs.Rectangle(-346,-265.7,808.1,566.2), new cjs.Rectangle(-346,-266.7,795.3,567.2), new cjs.Rectangle(-346,-269.7,782,570.2), new cjs.Rectangle(-346,-275.6,768.6,576.1), new cjs.Rectangle(-346,-284.1,755,584.6), new cjs.Rectangle(-346,-292.5,741,593), new cjs.Rectangle(-346,-300.6,726.7,601.1), new cjs.Rectangle(-346,-308.2,712.1,608.7), new cjs.Rectangle(-346,-315.9,699,616.3), new cjs.Rectangle(-346,-323.2,699,623.7), new cjs.Rectangle(-346,-330.3,699,630.8), new cjs.Rectangle(-346,-337.1,699,637.6), new cjs.Rectangle(-346,-343.7,699,644.2), new cjs.Rectangle(-346,-349.9,699,650.4), new cjs.Rectangle(-346,-355.9,699,656.4), new cjs.Rectangle(-346,-361.6,699,662.1), new cjs.Rectangle(-346,-367.1,699,667.6), new cjs.Rectangle(-346,-372.2,699,672.7), rect=new cjs.Rectangle(-346,-377.3,699,677.8), rect, rect=new cjs.Rectangle(-346,-377.1,699,677.6), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-346,-377.3,699,677.8), new cjs.Rectangle(-346,-367.1,699,667.6), new cjs.Rectangle(-346,-355.9,699,656.4), new cjs.Rectangle(-346,-343.7,699,644.2), new cjs.Rectangle(-346,-330.3,699,630.8), new cjs.Rectangle(-346,-315.8,699,616.3), new cjs.Rectangle(-346,-300.6,726.7,601.1), new cjs.Rectangle(-346,-284.1,755,584.6), new cjs.Rectangle(-346,-269.7,782.1,570.2), new cjs.Rectangle(-346,-263.3,808.2,563.8), new cjs.Rectangle(-346,-256,833.2,556.5), new cjs.Rectangle(-346,-247.8,857.5,548.3), rect=new cjs.Rectangle(-346,-110.4,699,410.9), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation4_17 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_337 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(337).call(this.frame_337).wait(1));

	// рот 3
	this.instance = new lib.pumpkin4_part8();
	this.instance.setTransform(-12.1,49);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(312).to({rotation:-15,y:213,alpha:0.012},11).to({_off:true},1).wait(14));

	// Слой 2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	var mask_graphics_0 = new cjs.Graphics().p("EhXxAd8MAAAg73MA/SAAAQAGJqJTDyIgai0ID8AhIAzDoQCBAdCUARIgNjVIEeAMIAVDfQBYADBbgBQBiACBcgEIAbjSIEtgNIgWCxIFghGIAYjHIEFgrIgKBsQGLj+B1n9MA9SAAAMAAAA73g");
	var mask_graphics_178 = new cjs.Graphics().p("AgqeQIAAjMQjZABiqgFIgBCvIjMAIIhVjGQg1gFgsgGQhggMhVgOIAHCsIjIg8IgdicIgUgFQivgsiZibMg/SAAAMAAAg0jMCvjAAAMAAAA0jMg9SAAAQiEBfjABCIgQCxIi2BBIgIi5QiOAhinAVIgpC3IjZANIgJirQizALjJAAIAADIg");

	this.timeline.addTween(cjs.Tween.get(mask).to({graphics:mask_graphics_0,x:-18.1,y:190.1}).wait(152).to({graphics:null,x:0,y:0}).wait(26).to({graphics:mask_graphics_178,x:-18.1,y:-144.4}).wait(160));

	// нож
	this.instance_1 = new lib.knife();
	this.instance_1.setTransform(-218.4,25,1,1,-33.4,0,0,143.3,-0.7);

	this.instance_1.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({regY:-0.6,rotation:-25.9,x:-173.8,y:1.5},7).to({rotation:-47.9,x:-135.9,y:33.5},7).to({rotation:-89.5,x:-125.4,y:44.1},8).to({x:-114.9,y:21.1},4).to({x:-102.9,y:19.1},5).to({x:-86.6,y:77.1},8).to({x:-66,y:75.1},7).to({x:-69.3,y:31.6},7).to({x:-42.9},7).to({x:-29.4,y:83.9},7).to({x:0.1,y:73.9},9).to({x:6.1,y:44.4},7).to({rotation:-81.6,x:36.1,y:42.4},10).to({x:47.1,y:59.4},8).to({x:67.6,y:53.9},10).to({x:78.1,y:33.9},7).to({x:97.5,y:27.9},9).to({x:105,y:46.9},7).to({rotation:-134.3,x:106.5,y:37.9},8).to({rotation:-172.5,x:126.5,y:2.9},9).to({rotation:0,skewX:-7.5,skewY:172.5,x:145,y:-7.7},1).to({regY:-0.5,skewX:-43.2,skewY:136.8,x:-45.4,y:-52.1},12).to({x:-173.9,y:0.9},14).to({x:-169.9,y:18.9},10).to({skewX:-66.4,skewY:113.6,x:-155.5,y:46.9},9).to({regY:-0.4,skewX:-82.7,skewY:97.3,x:-141.4,y:80.5},8).to({x:-120.9,y:77},6).to({x:-117.4,y:38},6).to({x:-93.7,y:45.5},6).to({x:-95.7,y:86.3},6).to({x:-76.7,y:84.9},7).to({x:-63.2,y:50.4},6).to({regY:-0.5,skewX:-87.1,skewY:92.9,x:-31.7,y:57.9},6).to({x:-27.2,y:93.9},6).to({x:-8.7,y:87.4},6).to({x:2.8,y:67.4},5).to({x:32.3,y:62.9},6).to({x:37.3,y:91.4},5).to({x:55.8,y:86.3},5).to({x:67.8,y:69.8},6).to({x:90.3,y:63.8},7).to({x:92.8,y:93.8},5).to({x:107.8,y:87.3},5).to({x:110.3,y:51.3},7).to({regX:143.2,skewX:-73.6,skewY:106.4,x:145.3,y:7.2},7).to({x:151.3,y:-10.3},5).to({regY:-0.6,skewX:42.4,skewY:222.4,x:190.7,y:-216.8,alpha:0.012},13).to({_off:true},1).wait(1));

	// рот2
	this.instance_2 = new lib.pumpkin4_part3();
	this.instance_2.setTransform(-12.1,49);
	this.instance_2.alpha = 0.012;
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(35).to({_off:false},0).to({alpha:1},86).wait(217));

	// рот1
	this.instance_3 = new lib.pumpkin4_part2();
	this.instance_3.setTransform(-12.6,46.4);
	this.instance_3.alpha = 0.012;
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(35).to({_off:false},0).to({alpha:1},86).wait(217));

	// глаз1_1
	this.instance_4 = new lib.pumpkin4_part7();
	this.instance_4.setTransform(68.9,-41.5);

	this.instance_5 = new lib.pumpkin4_part6();
	this.instance_5.setTransform(53.3,-43.6);

	this.instance_6 = new lib.pumpkin4_part5();
	this.instance_6.setTransform(-93.1,-41);

	this.instance_7 = new lib.pumpkin4_part4();
	this.instance_7.setTransform(-76.9,-43.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4}]}).wait(338));

	// тыква вырезан
	this.instance_8 = new lib.pumpkin4_part1();
	this.instance_8.setTransform(-9.5,5.6);
	this.instance_8.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(338));

	// тыква перед
	this.instance_9 = new lib.pumpkin_front_part1();
	this.instance_9.setTransform(-9.5,5.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(338));

	// тыква зад
	this.instance_10 = new lib.pumpkin_back();
	this.instance_10.setTransform(-9.5,5.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(338));

	// свеча
	this.instance_11 = new lib.candle2();
	this.instance_11.setTransform(-233.5,38.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(338));

	// тыква верх
	this.instance_12 = new lib.pumpkin_front_part2();
	this.instance_12.setTransform(-67.2,-0.8,1,1,-5);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(338));

	// стол
	this.instance_13 = new lib.table_2_img();
	this.instance_13.setTransform(-346,50.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(338));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-467.2,-110.4,820.2,410.9);
p.frameBounds = [rect, new cjs.Rectangle(-463,-110.4,816.1,410.9), new cjs.Rectangle(-459.5,-110.4,812.6,410.9), new cjs.Rectangle(-455.5,-110.4,808.6,410.9), new cjs.Rectangle(-451.4,-110.4,804.4,410.9), new cjs.Rectangle(-447.1,-110.4,800.2,410.9), new cjs.Rectangle(-443.2,-110.4,796.3,410.9), new cjs.Rectangle(-439.2,-110.4,792.2,410.9), new cjs.Rectangle(-427,-110.4,780.1,410.9), new cjs.Rectangle(-414.7,-110.4,767.7,410.9), new cjs.Rectangle(-401.1,-110.4,754.1,410.9), new cjs.Rectangle(-387.3,-110.4,740.4,410.9), new cjs.Rectangle(-372.2,-110.4,725.3,410.9), new cjs.Rectangle(-357.2,-110.4,710.2,410.9), rect=new cjs.Rectangle(-346,-110.4,699,410.9), rect, rect, new cjs.Rectangle(-346,-110.4,699,412.1), new cjs.Rectangle(-346,-110.4,699,422.6), new cjs.Rectangle(-346,-110.4,699,430.6), new cjs.Rectangle(-346,-110.4,699,436.4), new cjs.Rectangle(-346,-110.4,699,439.8), new cjs.Rectangle(-346,-110.4,699,440.9), new cjs.Rectangle(-346,-110.4,699,435.1), new cjs.Rectangle(-346,-110.4,699,429.4), new cjs.Rectangle(-346,-110.4,699,423.6), new cjs.Rectangle(-346,-110.4,699,417.9), new cjs.Rectangle(-346,-110.4,699,417.5), new cjs.Rectangle(-346,-110.4,699,417.1), new cjs.Rectangle(-346,-110.4,699,416.7), new cjs.Rectangle(-346,-110.4,699,416.3), new cjs.Rectangle(-346,-110.4,699,415.9), new cjs.Rectangle(-346,-110.4,699,423.1), new cjs.Rectangle(-346,-110.4,699,430.3), new cjs.Rectangle(-346,-110.4,699,437.6), new cjs.Rectangle(-346,-110.4,699,444.8), new cjs.Rectangle(-346,-110.4,699,452.1), new cjs.Rectangle(-346,-110.4,699,459.3), new cjs.Rectangle(-346,-110.4,699,466.6), new cjs.Rectangle(-346,-110.4,699,473.9), new cjs.Rectangle(-346,-110.4,699,473.6), new cjs.Rectangle(-346,-110.4,699,473.3), new cjs.Rectangle(-346,-110.4,699,473), new cjs.Rectangle(-346,-110.4,699,472.7), new cjs.Rectangle(-346,-110.4,699,472.4), new cjs.Rectangle(-346,-110.4,699,472.2), new cjs.Rectangle(-346,-110.4,699,471.9), new cjs.Rectangle(-346,-110.4,699,465.7), new cjs.Rectangle(-346,-110.4,699,459.5), new cjs.Rectangle(-346,-110.4,699,453.3), new cjs.Rectangle(-346,-110.4,699,447), new cjs.Rectangle(-346,-110.4,699,440.8), new cjs.Rectangle(-346,-110.4,699,434.6), rect=new cjs.Rectangle(-346,-110.4,699,428.4), rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-346,-110.4,699,435.9), new cjs.Rectangle(-346,-110.4,699,443.4), new cjs.Rectangle(-346,-110.4,699,450.8), new cjs.Rectangle(-346,-110.4,699,458.3), new cjs.Rectangle(-346,-110.4,699,465.8), new cjs.Rectangle(-346,-110.4,699,473.3), new cjs.Rectangle(-346,-110.4,699,480.7), new cjs.Rectangle(-346,-110.4,699,479.6), new cjs.Rectangle(-346,-110.4,699,478.5), new cjs.Rectangle(-346,-110.4,699,477.4), new cjs.Rectangle(-346,-110.4,699,476.3), new cjs.Rectangle(-346,-110.4,699,475.2), new cjs.Rectangle(-346,-110.4,699,474.1), new cjs.Rectangle(-346,-110.4,699,472.9), new cjs.Rectangle(-346,-110.4,699,471.8), new cjs.Rectangle(-346,-110.4,699,470.7), new cjs.Rectangle(-346,-110.4,699,466.5), new cjs.Rectangle(-346,-110.4,699,462.2), new cjs.Rectangle(-346,-110.4,699,458), new cjs.Rectangle(-346,-110.4,699,453.8), new cjs.Rectangle(-346,-110.4,699,449.6), new cjs.Rectangle(-346,-110.4,699,445.4), rect=new cjs.Rectangle(-346,-110.4,699,441.2), rect, rect, new cjs.Rectangle(-346,-110.4,699,441), new cjs.Rectangle(-346,-110.4,699,440.9), new cjs.Rectangle(-346,-110.4,699,440.7), new cjs.Rectangle(-346,-110.4,699,440.4), new cjs.Rectangle(-346,-110.4,699,440), new cjs.Rectangle(-346,-110.4,699,439.7), new cjs.Rectangle(-346,-110.4,699,439.3), new cjs.Rectangle(-346,-110.4,699,438.8), new cjs.Rectangle(-346,-110.4,699,440.9), new cjs.Rectangle(-346,-110.4,699,443), new cjs.Rectangle(-346,-110.4,699,445.2), new cjs.Rectangle(-346,-110.4,699,447.3), new cjs.Rectangle(-346,-110.4,699,449.4), new cjs.Rectangle(-346,-110.4,699,451.5), new cjs.Rectangle(-346,-110.4,699,453.7), new cjs.Rectangle(-346,-110.4,699,455.8), new cjs.Rectangle(-346,-110.4,699,455.2), new cjs.Rectangle(-346,-110.4,699,454.6), new cjs.Rectangle(-346,-110.4,699,454.1), new cjs.Rectangle(-346,-110.4,699,453.5), new cjs.Rectangle(-346,-110.4,699,453), new cjs.Rectangle(-346,-110.4,699,452.4), new cjs.Rectangle(-346,-110.4,699,451.9), new cjs.Rectangle(-346,-110.4,699,451.3), new cjs.Rectangle(-346,-110.4,699,450.8), new cjs.Rectangle(-346,-110.4,699,450.3), new cjs.Rectangle(-346,-110.4,699,447.4), new cjs.Rectangle(-346,-110.4,699,444.5), new cjs.Rectangle(-346,-110.4,699,441.7), new cjs.Rectangle(-346,-110.4,699,438.8), new cjs.Rectangle(-346,-110.4,699,435.9), new cjs.Rectangle(-346,-110.4,699,433.1), new cjs.Rectangle(-346,-110.4,699,430.3), new cjs.Rectangle(-346,-110.4,699,429.6), new cjs.Rectangle(-346,-110.4,699,428.9), new cjs.Rectangle(-346,-110.4,699,428.2), new cjs.Rectangle(-346,-110.4,699,427.6), new cjs.Rectangle(-346,-110.4,699,426.9), new cjs.Rectangle(-346,-110.4,699,426.2), new cjs.Rectangle(-346,-110.4,699,425.6), new cjs.Rectangle(-346,-110.4,699,424.9), new cjs.Rectangle(-346,-110.4,699,424.3), new cjs.Rectangle(-346,-110.4,699,427), new cjs.Rectangle(-346,-110.4,699,429.7), new cjs.Rectangle(-346,-110.4,699,432.4), new cjs.Rectangle(-346,-110.4,699,435.1), new cjs.Rectangle(-346,-110.4,699,437.8), new cjs.Rectangle(-346,-110.4,699,440.6), new cjs.Rectangle(-346,-110.4,699,443.3), new cjs.Rectangle(-346,-110.4,699,442.9), new cjs.Rectangle(-346,-110.4,699,441.9), new cjs.Rectangle(-346,-110.4,699,438), new cjs.Rectangle(-346,-110.4,699,430.6), new cjs.Rectangle(-346,-110.4,699,419.2), rect=new cjs.Rectangle(-346,-110.4,699,410.9), rect, rect, rect, rect, new cjs.Rectangle(-346,-110.4,709.6,410.9), new cjs.Rectangle(-346,-110.4,721.5,410.9), new cjs.Rectangle(-346,-110.4,732,410.9), new cjs.Rectangle(-346,-110.4,740.9,410.9), new cjs.Rectangle(-346,-110.4,748.4,410.9), new cjs.Rectangle(-346,-110.4,754.3,410.9), new cjs.Rectangle(-346,-110.4,758.8,410.9), new cjs.Rectangle(-346,-110.4,777.3,410.9), new cjs.Rectangle(-346,-110.4,760,410.9), new cjs.Rectangle(-346,-110.4,742,410.9), new cjs.Rectangle(-346,-116.1,723.3,416.6), new cjs.Rectangle(-346,-133.9,703.7,434.4), new cjs.Rectangle(-346,-151.2,699,451.7), new cjs.Rectangle(-346,-168.2,699,468.7), new cjs.Rectangle(-346,-184.9,699,485.4), new cjs.Rectangle(-346,-201.1,699,501.6), new cjs.Rectangle(-346,-216.9,699,517.4), new cjs.Rectangle(-346,-232.1,699,532.6), new cjs.Rectangle(-346,-246.9,699,547.4), new cjs.Rectangle(-346,-261.3,699,561.8), new cjs.Rectangle(-346,-256.9,699,557.3), new cjs.Rectangle(-346,-253.1,699,553.6), new cjs.Rectangle(-346,-249.3,699,549.8), new cjs.Rectangle(-346,-245.5,699,546), new cjs.Rectangle(-346,-241.7,699,542.2), new cjs.Rectangle(-346,-238,699,538.5), new cjs.Rectangle(-346,-234.2,699,534.7), new cjs.Rectangle(-346,-230.4,699,530.9), new cjs.Rectangle(-346,-226.6,699,527.1), new cjs.Rectangle(-346,-222.8,699,523.3), new cjs.Rectangle(-346,-219,699,519.5), new cjs.Rectangle(-346,-215.2,699,515.7), new cjs.Rectangle(-346,-211.5,699,512), new cjs.Rectangle(-346,-208.3,699,508.8), new cjs.Rectangle(-346,-205.7,699,506.2), new cjs.Rectangle(-346,-203.9,699,504.4), new cjs.Rectangle(-346,-202.1,699,502.6), new cjs.Rectangle(-346,-200.3,699,500.8), new cjs.Rectangle(-346,-198.5,699,499), new cjs.Rectangle(-346,-196.7,699,497.2), new cjs.Rectangle(-346,-194.9,699,495.4), new cjs.Rectangle(-346,-193.1,699,493.6), new cjs.Rectangle(-346,-191.3,699,491.8), new cjs.Rectangle(-346,-190.3,699,490.8), new cjs.Rectangle(-346,-195.5,699,496), new cjs.Rectangle(-346,-200.4,699,500.9), new cjs.Rectangle(-346,-204.8,699,505.3), new cjs.Rectangle(-346,-209.3,699,509.8), new cjs.Rectangle(-346,-212.9,699,513.4), new cjs.Rectangle(-346,-215.9,699,516.4), new cjs.Rectangle(-346,-218.8,699,519.3), new cjs.Rectangle(-346,-220.8,699,521.3), new cjs.Rectangle(-346,-222.6,699,523.1), new cjs.Rectangle(-346,-221.3,699,521.8), new cjs.Rectangle(-346,-220.1,699,520.6), new cjs.Rectangle(-346,-218.8,699,519.3), new cjs.Rectangle(-346,-216.8,699,517.3), new cjs.Rectangle(-346,-214.5,699,515), new cjs.Rectangle(-346,-211.8,699,512.3), new cjs.Rectangle(-346,-208.9,699,509.4), new cjs.Rectangle(-346,-205.7,699,506.2), new cjs.Rectangle(-346,-206.1,699,506.6), new cjs.Rectangle(-346,-206.6,699,507.1), new cjs.Rectangle(-346,-207.2,699,507.7), new cjs.Rectangle(-346,-207.8,699,508.3), new cjs.Rectangle(-346,-208.4,699,508.9), new cjs.Rectangle(-346,-209.2,699,509.7), new cjs.Rectangle(-346,-215.5,699,516), new cjs.Rectangle(-346,-222,699,522.5), new cjs.Rectangle(-346,-228.5,699,529), new cjs.Rectangle(-346,-235,699,535.5), new cjs.Rectangle(-346,-241.5,699,542), new cjs.Rectangle(-346,-248.2,699,548.7), new cjs.Rectangle(-346,-246.8,699,547.3), new cjs.Rectangle(-346,-245.5,699,546), new cjs.Rectangle(-346,-244.3,699,544.8), new cjs.Rectangle(-346,-243,699,543.5), new cjs.Rectangle(-346,-241.8,699,542.3), new cjs.Rectangle(-346,-240.7,699,541.2), new cjs.Rectangle(-346,-233.7,699,534.2), new cjs.Rectangle(-346,-226.9,699,527.4), new cjs.Rectangle(-346,-220,699,520.5), new cjs.Rectangle(-346,-213.2,699,513.7), new cjs.Rectangle(-346,-206.4,699,506.9), new cjs.Rectangle(-346,-199.9,699,500.4), new cjs.Rectangle(-346,-199.8,699,500.3), new cjs.Rectangle(-346,-200,699,500.5), new cjs.Rectangle(-346,-200.2,699,500.7), new cjs.Rectangle(-346,-200.5,699,501), new cjs.Rectangle(-346,-200.7,699,501.2), new cjs.Rectangle(-346,-200.9,699,501.4), new cjs.Rectangle(-346,-201.3,699,501.8), new cjs.Rectangle(-346,-206.9,699,507.4), new cjs.Rectangle(-346,-212.6,699,513.1), new cjs.Rectangle(-346,-218.4,699,518.9), new cjs.Rectangle(-346,-224.1,699,524.6), new cjs.Rectangle(-346,-229.9,699,530.4), new cjs.Rectangle(-346,-235.8,699,536.3), new cjs.Rectangle(-346,-234.6,699,535.1), new cjs.Rectangle(-346,-233.5,699,534), new cjs.Rectangle(-346,-232.4,699,532.9), new cjs.Rectangle(-346,-231.2,699,531.7), new cjs.Rectangle(-346,-230,699,530.5), new cjs.Rectangle(-346,-228.9,699,529.4), new cjs.Rectangle(-346,-222.7,699,523.2), new cjs.Rectangle(-346,-216.7,699,517.2), new cjs.Rectangle(-346,-210.7,699,511.2), new cjs.Rectangle(-346,-204.7,699,505.2), new cjs.Rectangle(-346,-198.7,699,499.2), new cjs.Rectangle(-346,-192.9,699,493.4), new cjs.Rectangle(-346,-193.8,699,494.3), new cjs.Rectangle(-346,-194.9,699,495.4), new cjs.Rectangle(-346,-196,699,496.5), new cjs.Rectangle(-346,-197.1,699,497.6), new cjs.Rectangle(-346,-198.1,699,498.6), new cjs.Rectangle(-346,-199.4,699,499.9), new cjs.Rectangle(-346,-203.2,699,503.7), new cjs.Rectangle(-346,-207.2,699,507.7), new cjs.Rectangle(-346,-211.2,699,511.7), new cjs.Rectangle(-346,-215.2,699,515.7), new cjs.Rectangle(-346,-219.4,699,519.9), new cjs.Rectangle(-346,-220,699,520.5), new cjs.Rectangle(-346,-220.8,699,521.3), new cjs.Rectangle(-346,-221.5,699,522), new cjs.Rectangle(-346,-222.3,699,522.8), new cjs.Rectangle(-346,-223,699,523.5), new cjs.Rectangle(-346,-223.9,699,524.4), new cjs.Rectangle(-346,-218.1,699,518.6), new cjs.Rectangle(-346,-212.4,699,512.9), new cjs.Rectangle(-346,-206.7,699,507.2), new cjs.Rectangle(-346,-201,699,501.5), new cjs.Rectangle(-346,-195.4,699,495.9), new cjs.Rectangle(-346,-196.3,699,496.8), new cjs.Rectangle(-346,-197.3,699,497.8), new cjs.Rectangle(-346,-198.3,699,498.8), new cjs.Rectangle(-346,-199.4,699,499.9), new cjs.Rectangle(-346,-200.5,699,501), new cjs.Rectangle(-346,-203.1,699,503.6), new cjs.Rectangle(-346,-205.8,699,506.3), new cjs.Rectangle(-346,-208.6,699,509.1), new cjs.Rectangle(-346,-211.3,699,511.8), new cjs.Rectangle(-346,-214.1,699,514.6), new cjs.Rectangle(-346,-217,699,517.5), new cjs.Rectangle(-346,-217.7,699,518.2), new cjs.Rectangle(-346,-218.5,699,519), new cjs.Rectangle(-346,-219.4,699,519.9), new cjs.Rectangle(-346,-220.3,699,520.8), new cjs.Rectangle(-346,-221.1,699,521.6), new cjs.Rectangle(-346,-222,699,522.5), new cjs.Rectangle(-346,-223,699,523.5), new cjs.Rectangle(-346,-216.9,699,517.4), new cjs.Rectangle(-346,-210.9,699,511.4), new cjs.Rectangle(-346,-204.9,699,505.4), new cjs.Rectangle(-346,-198.9,699,499.4), new cjs.Rectangle(-346,-193,699,493.5), new cjs.Rectangle(-346,-194.2,699,494.7), new cjs.Rectangle(-346,-195.5,699,496), new cjs.Rectangle(-346,-196.8,699,497.3), new cjs.Rectangle(-346,-198.1,699,498.6), new cjs.Rectangle(-346,-199.5,699,500), new cjs.Rectangle(-346,-204.5,699,505), new cjs.Rectangle(-346,-209.6,699,510.1), new cjs.Rectangle(-346,-214.8,699,515.3), new cjs.Rectangle(-346,-219.9,699,520.4), new cjs.Rectangle(-346,-225,699,525.5), new cjs.Rectangle(-346,-230.2,699,530.7), new cjs.Rectangle(-346,-235.5,699,536), new cjs.Rectangle(-346,-241.5,699,542), new cjs.Rectangle(-346,-247.5,699,548), new cjs.Rectangle(-346,-253.1,699,553.6), new cjs.Rectangle(-346,-258.3,699,558.8), new cjs.Rectangle(-346,-263.2,699,563.7), new cjs.Rectangle(-346,-267.9,699,568.3), new cjs.Rectangle(-346,-272.4,699,572.9), new cjs.Rectangle(-346,-275.7,699,576.2), new cjs.Rectangle(-346,-279.2,699,579.7), new cjs.Rectangle(-346,-282.7,699,583.2), new cjs.Rectangle(-346,-286.2,699,586.7), new cjs.Rectangle(-346,-289.9,699,594.7), new cjs.Rectangle(-346,-292.2,699,592.7), new cjs.Rectangle(-346,-288.6,699,589.1), new cjs.Rectangle(-346,-278.7,715.5,579.2), new cjs.Rectangle(-346,-263.2,746.6,563.7), new cjs.Rectangle(-346,-244.1,771.5,544.6), new cjs.Rectangle(-346,-220.3,790.6,520.8), new cjs.Rectangle(-346,-193.8,802.9,494.3), new cjs.Rectangle(-346,-165.5,808.2,466), new cjs.Rectangle(-346,-170.9,810.8,471.4), new cjs.Rectangle(-346,-186.2,807.9,486.7), new cjs.Rectangle(-346,-201.1,798.1,501.6), new cjs.Rectangle(-346,-215.6,782.1,516.1), new cjs.Rectangle(-346,-229.8,760.1,530.3), new cjs.Rectangle(-346,-110.4,699,410.9)];


(lib.animation4_15 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_82 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(82).call(this.frame_82).wait(1));

	// глаз2_3
	this.instance = new lib.pumpkin4_part10();
	this.instance.setTransform(57.9,-41.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(67).to({rotation:30,y:48.5,alpha:0.012},7).to({_off:true},1).wait(8));

	// нож
	this.instance_1 = new lib.knife();
	this.instance_1.setTransform(-141.4,-54.4,1,1,-19.1,0,0,143.3,-0.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({rotation:19.5,x:22.2,y:-45.4},12).to({x:43.2,y:-28.9},3).to({rotation:-18.8,x:78,y:-25.9},8).to({regX:143.4,rotation:-98.2,x:62.6,y:-43.5},9).to({rotation:-169.7,y:-43.4},13).to({rotation:-223.9,x:56.1,y:-48.5},8).to({regX:143.3,rotation:-304.4,x:58.2,y:-29},7).to({x:45.7},7).to({x:21.7,y:-61},4).to({rotation:-393.4,x:-218.4,y:25},11).wait(1));

	// глаз2_2
	this.instance_2 = new lib.pumpkin4_part7();
	this.instance_2.setTransform(68.9,-41.5);
	this.instance_2.alpha = 0.012;
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(14).to({_off:false},0).to({alpha:1},42).wait(27));

	// глаз2_1
	this.instance_3 = new lib.pumpkin4_part6();
	this.instance_3.setTransform(53.3,-43.6);
	this.instance_3.alpha = 0.012;
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(14).to({_off:false},0).to({alpha:1},42).wait(27));

	// рот 3
	this.instance_4 = new lib.pumpkin4_part8();
	this.instance_4.setTransform(-12.1,49);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(83));

	// рот2
	this.instance_5 = new lib.pumpkin4_part3();
	this.instance_5.setTransform(-12.1,49);
	this.instance_5.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(83));

	// рот1
	this.instance_6 = new lib.pumpkin4_part2();
	this.instance_6.setTransform(-12.6,46.4);
	this.instance_6.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(83));

	// глаз1_1
	this.instance_7 = new lib.pumpkin4_part5();
	this.instance_7.setTransform(-93.1,-41);

	this.instance_8 = new lib.pumpkin4_part4();
	this.instance_8.setTransform(-76.9,-43.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_8},{t:this.instance_7}]}).wait(83));

	// тыква вырезан
	this.instance_9 = new lib.pumpkin4_part1();
	this.instance_9.setTransform(-9.5,5.6);
	this.instance_9.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(83));

	// тыква перед
	this.instance_10 = new lib.pumpkin_front_part1();
	this.instance_10.setTransform(-9.5,5.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(83));

	// тыква зад
	this.instance_11 = new lib.pumpkin_back();
	this.instance_11.setTransform(-9.5,5.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(83));

	// свеча
	this.instance_12 = new lib.candle2();
	this.instance_12.setTransform(-233.5,38.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(83));

	// тыква верх
	this.instance_13 = new lib.pumpkin_front_part2();
	this.instance_13.setTransform(-67.2,-0.8,1,1,-5);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(83));

	// стол
	this.instance_14 = new lib.table_2_img();
	this.instance_14.setTransform(-346,50.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(83));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-417.7,-110.4,770.8,410.9);
p.frameBounds = [rect, new cjs.Rectangle(-407.8,-110.4,760.9,410.9), new cjs.Rectangle(-397.2,-110.4,750.3,410.9), new cjs.Rectangle(-385.7,-110.4,738.8,410.9), new cjs.Rectangle(-373.3,-110.4,726.3,410.9), new cjs.Rectangle(-360,-110.4,713,410.9), rect=new cjs.Rectangle(-346,-110.4,699,410.9), rect, rect, new cjs.Rectangle(-346,-113.8,699,414.3), new cjs.Rectangle(-346,-128.8,699,429.3), new cjs.Rectangle(-346,-143.4,699,443.9), new cjs.Rectangle(-346,-157.7,699,458.2), new cjs.Rectangle(-346,-151.4,699,451.9), new cjs.Rectangle(-346,-145.9,699,446.4), new cjs.Rectangle(-346,-141.2,699,441.7), new cjs.Rectangle(-346,-117.7,699,418.2), rect=new cjs.Rectangle(-346,-110.4,699,410.9), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-346,-114,699,414.5), new cjs.Rectangle(-346,-146.9,699,447.4), new cjs.Rectangle(-346,-178.4,699,478.9), new cjs.Rectangle(-346,-208.2,699,508.7), new cjs.Rectangle(-346,-235.6,699,536.1), new cjs.Rectangle(-346,-260.9,699,561.4), new cjs.Rectangle(-346,-291.9,699,592.4), new cjs.Rectangle(-346,-313.6,699,614.1), new cjs.Rectangle(-346,-324.4,699,624.9), new cjs.Rectangle(-346,-323.7,699,624.2), new cjs.Rectangle(-346,-318.7,699,619.2), new cjs.Rectangle(-346,-302.4,699,602.8), new cjs.Rectangle(-346,-275.3,699,575.8), rect=new cjs.Rectangle(-346,-274.9,699,575.3), rect, rect, rect, rect, rect, new cjs.Rectangle(-346,-275.3,699,575.8), new cjs.Rectangle(-346,-282.9,699,583.3), new cjs.Rectangle(-346,-290.9,699,591.3), new cjs.Rectangle(-346,-298.9,699,599.3), new cjs.Rectangle(-346,-307.3,699,607.8), new cjs.Rectangle(-346,-276.2,699,576.7), new cjs.Rectangle(-346,-240.4,699,540.9), new cjs.Rectangle(-346,-201.3,699,501.8), new cjs.Rectangle(-346,-159.1,699,459.6), new cjs.Rectangle(-368.6,-113.3,721.6,413.8), new cjs.Rectangle(-395.5,-110.4,748.6,410.9), new cjs.Rectangle(-417.6,-110.4,770.7,410.9), new cjs.Rectangle(-438.2,-110.4,791.3,410.9), new cjs.Rectangle(-453.3,-110.4,806.4,410.9), new cjs.Rectangle(-462.7,-110.4,815.7,410.9), new cjs.Rectangle(-467.2,-110.4,820.2,410.9)];


(lib.animation4_13 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_83 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(83).call(this.frame_83).wait(1));

	// глаз1_3
	this.instance = new lib.pumpkin4_part9();
	this.instance.setTransform(-82.1,-41);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(64).to({rotation:-45,y:32.5,alpha:0.012},10).to({_off:true},1).wait(9));

	// нож
	this.instance_1 = new lib.knife();
	this.instance_1.setTransform(-123.9,-56.4,1,1,-29,0,0,143.3,-0.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({regX:143.2,rotation:29.7,x:-113.4,y:-71.9},8).to({rotation:29.7,x:-85.4,y:-63.9},4).to({rotation:5.8,x:-80.4,y:-41},6).to({regX:143.3,rotation:-24.2,x:-63.8,y:-21.5},7).to({regX:143.2,rotation:-103.2,x:-54.5,y:-41.8},8).to({regX:143.3,regY:-0.5,rotation:-156.9,x:-52.4,y:-47.9},8).to({regY:-0.6,rotation:-224.9,x:-55.8,y:-41.3},5).to({rotation:-275.6,x:-67.2,y:-37.3},8).to({rotation:-298.8,x:-80.8,y:-27.9},10).to({regY:-0.7,rotation:-379.1,x:-109.9,y:-50.9},10).to({x:-141.4,y:-54.4},9).wait(1));

	// глаз1_2
	this.instance_2 = new lib.pumpkin4_part5();
	this.instance_2.setTransform(-93.1,-41);
	this.instance_2.alpha = 0.012;
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(19).to({_off:false},0).to({alpha:1},48).wait(17));

	// глаз1_1
	this.instance_3 = new lib.pumpkin4_part4();
	this.instance_3.setTransform(-76.9,-43.1);
	this.instance_3.alpha = 0.012;
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(19).to({_off:false},0).to({alpha:1},48).wait(17));

	// глаз2_3
	this.instance_4 = new lib.pumpkin4_part10();
	this.instance_4.setTransform(57.9,-41.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(84));

	// глаз2_2
	this.instance_5 = new lib.pumpkin4_part7();
	this.instance_5.setTransform(68.9,-41.5);
	this.instance_5.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(84));

	// глаз2_1
	this.instance_6 = new lib.pumpkin4_part6();
	this.instance_6.setTransform(53.3,-43.6);
	this.instance_6.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(84));

	// рот 3
	this.instance_7 = new lib.pumpkin4_part8();
	this.instance_7.setTransform(-12.1,49);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(84));

	// рот2
	this.instance_8 = new lib.pumpkin4_part3();
	this.instance_8.setTransform(-12.1,49);
	this.instance_8.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(84));

	// рот1
	this.instance_9 = new lib.pumpkin4_part2();
	this.instance_9.setTransform(-12.6,46.4);
	this.instance_9.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(84));

	// тыква вырезан
	this.instance_10 = new lib.pumpkin4_part1();
	this.instance_10.setTransform(-9.5,5.6);
	this.instance_10.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(84));

	// тыква перед
	this.instance_11 = new lib.pumpkin_front_part1();
	this.instance_11.setTransform(-9.5,5.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(84));

	// тыква зад
	this.instance_12 = new lib.pumpkin_back();
	this.instance_12.setTransform(-9.5,5.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(84));

	// свеча
	this.instance_13 = new lib.candle2();
	this.instance_13.setTransform(-233.5,38.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(84));

	// тыква верх
	this.instance_14 = new lib.pumpkin_front_part2();
	this.instance_14.setTransform(-67.2,-0.8,1,1,-5);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(84));

	// стол
	this.instance_15 = new lib.table_2_img();
	this.instance_15.setTransform(-346,50.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(84));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-383,-110.4,736,410.9);
p.frameBounds = [rect, new cjs.Rectangle(-395.2,-110.4,748.2,410.9), new cjs.Rectangle(-402.9,-110.4,756,410.9), new cjs.Rectangle(-406.3,-110.4,759.3,410.9), new cjs.Rectangle(-405,-110.4,758.1,410.9), new cjs.Rectangle(-403.6,-121.5,756.6,422), new cjs.Rectangle(-397.2,-159.4,750.3,459.9), new cjs.Rectangle(-386.6,-195.1,739.6,495.6), new cjs.Rectangle(-371.4,-229.3,724.5,529.8), new cjs.Rectangle(-364.3,-226.6,717.4,527.1), new cjs.Rectangle(-357.3,-224.6,710.4,525.1), new cjs.Rectangle(-350.3,-222.6,703.4,523.1), new cjs.Rectangle(-346,-221.3,699,521.8), new cjs.Rectangle(-350.6,-199.7,703.6,500.2), new cjs.Rectangle(-356.6,-178,709.7,478.5), new cjs.Rectangle(-361.1,-156.7,714.1,457.2), new cjs.Rectangle(-364.4,-133.9,717.4,434.4), new cjs.Rectangle(-366.4,-110.9,719.5,411.4), new cjs.Rectangle(-367,-110.4,720.1,410.9), new cjs.Rectangle(-364.6,-110.4,717.7,410.9), new cjs.Rectangle(-362.3,-110.4,715.4,410.9), new cjs.Rectangle(-359.5,-110.4,712.5,410.9), new cjs.Rectangle(-355,-110.4,708.1,410.9), new cjs.Rectangle(-348.9,-110.4,702,410.9), rect=new cjs.Rectangle(-346,-110.4,699,410.9), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-346,-148.4,699,448.9), new cjs.Rectangle(-346,-207.3,699,507.8), new cjs.Rectangle(-346,-257,699,557.5), new cjs.Rectangle(-346,-275.9,699,576.3), new cjs.Rectangle(-346,-291.9,699,592.3), new cjs.Rectangle(-346,-304.9,699,605.4), new cjs.Rectangle(-346,-315,699,615.5), new cjs.Rectangle(-346,-321.5,699,622), new cjs.Rectangle(-346,-324.5,699,625), new cjs.Rectangle(-346,-324.1,699,624.6), new cjs.Rectangle(-346,-324,699,624.5), new cjs.Rectangle(-346,-322.4,699,622.8), new cjs.Rectangle(-346,-320.2,699,620.7), new cjs.Rectangle(-346,-317.6,699,618.1), new cjs.Rectangle(-346,-314.7,699,615.2), new cjs.Rectangle(-346,-311.3,699,611.8), new cjs.Rectangle(-346,-307.2,699,607.7), new cjs.Rectangle(-346,-302.9,699,603.3), new cjs.Rectangle(-346,-298.2,699,598.7), new cjs.Rectangle(-346,-292.6,699,593.1), new cjs.Rectangle(-346,-287.3,699,587.8), new cjs.Rectangle(-346,-269.6,699,570.1), new cjs.Rectangle(-346,-247.6,699,548.1), new cjs.Rectangle(-346,-221.3,699,521.8), new cjs.Rectangle(-351.5,-191.6,704.6,492.1), new cjs.Rectangle(-369,-158.7,722,459.2), new cjs.Rectangle(-381.2,-123.5,734.2,424), new cjs.Rectangle(-387.8,-110.4,740.9,410.9), new cjs.Rectangle(-390.8,-110.4,743.8,410.9), new cjs.Rectangle(-391.1,-110.4,744.2,410.9), new cjs.Rectangle(-386.2,-110.4,739.3,410.9), new cjs.Rectangle(-389.4,-110.4,742.5,410.9), new cjs.Rectangle(-392.9,-110.4,746,410.9), new cjs.Rectangle(-396.4,-110.4,749.5,410.9), new cjs.Rectangle(-399.9,-110.4,753,410.9), new cjs.Rectangle(-403.4,-110.4,756.5,410.9), new cjs.Rectangle(-406.9,-110.4,760,410.9), new cjs.Rectangle(-410.4,-110.4,763.5,410.9), new cjs.Rectangle(-413.9,-110.4,767,410.9), new cjs.Rectangle(-417.7,-110.4,770.8,410.9)];


(lib.animation4_11 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// нож
	this.instance = new lib.knife();
	this.instance.setTransform(153,120.5,1,1,-20.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:-29,x:-249,y:13.5},9).wait(1));

	// тыква перед
	this.instance_1 = new lib.pumpkin_front_part1();
	this.instance_1.setTransform(-9.5,5.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(10));

	// тыква зад
	this.instance_2 = new lib.pumpkin_back();
	this.instance_2.setTransform(-9.5,5.6);
	this.instance_2.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(10));

	// свеча
	this.instance_3 = new lib.candle2();
	this.instance_3.setTransform(-233.5,38.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(10));

	// тыква верх
	this.instance_4 = new lib.pumpkin_front_part2();
	this.instance_4.setTransform(-67.2,-0.8,1,1,-5);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(10));

	// стол
	this.instance_5 = new lib.table_2_img();
	this.instance_5.setTransform(-346,50.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-346,-110.4,699,410.9);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-383,-110.4,736,410.9)];


(lib.animation4_8 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_159 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(159).call(this.frame_159).wait(1));

	// сок
	this.instance = new lib.mak3();
	this.instance.setTransform(-6.5,-78.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(76).to({alpha:0.012},10).to({_off:true},1).wait(73));

	// тыква перед
	this.instance_1 = new lib.pumpkin_front_part1();
	this.instance_1.setTransform(-9.5,5.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(160));

	// ложка
	this.instance_2 = new lib.spoon();
	this.instance_2.setTransform(-161.5,-194.5,1,1,8.5);

	this.instance_3 = new lib.spoon2();
	this.instance_3.setTransform(-79.5,-34.5,1,1,38.5);
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({_off:true,rotation:38.5,x:-79.5,y:-34.5},12).wait(14).to({_off:false,rotation:14,x:39.5,y:-257.5},7).to({rotation:-1,x:-157.5,y:-197.5},7).to({_off:true,rotation:38.5,x:-79.5,y:-34.5},11).wait(12).to({_off:false,rotation:14,x:8.5,y:-257.5},7).to({rotation:-1,x:-157.5,y:-197.5},6).to({_off:true,rotation:38.5,x:-79.5,y:-34.5},11).wait(12).to({_off:false,rotation:14,x:36.5,y:-280.5},7).to({rotation:-1,x:-157.5,y:-197.5},6).to({_off:true,rotation:38.5,x:-79.5,y:-34.5},11).wait(12).to({_off:false,rotation:14,x:80.5,y:-270.5},7).to({rotation:-16,x:-143.5,y:-231.5},9).to({rotation:-31,x:-315.5,y:-170.5,alpha:0.012},7).to({_off:true},1).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({_off:false},12).to({rotation:2.5,x:-21.5,y:-267.5},14).to({_off:true,rotation:14,x:39.5,y:-257.5},7).wait(7).to({_off:false,rotation:38.5,x:-79.5,y:-34.5},11).to({rotation:2.5,x:-21.5,y:-267.5},12).to({_off:true,rotation:14,x:8.5,y:-257.5},7).wait(6).to({_off:false,rotation:38.5,x:-79.5,y:-34.5},11).to({rotation:2.5,x:-21.5,y:-267.5},12).to({_off:true,rotation:14,x:36.5,y:-280.5},7).wait(6).to({_off:false,rotation:38.5,x:-79.5,y:-34.5},11).to({rotation:2.5,x:-21.5,y:-267.5},12).to({_off:true,rotation:14,x:80.5,y:-270.5},7).wait(18));

	// Слой 7
	this.instance_4 = new lib.mak2();
	this.instance_4.setTransform(190.5,-178.5,1.154,0.698);
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(142).to({_off:false},0).wait(9).to({x:358.5,y:-145.5,alpha:0.012},7).to({_off:true},1).wait(1));

	// Слой 6
	this.instance_5 = new lib.mak2();
	this.instance_5.setTransform(145.5,-204.5,1.154,0.698);
	this.instance_5._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(106).to({_off:false},0).wait(45).to({x:313.5,y:-171.5,alpha:0.012},7).to({_off:true},1).wait(1));

	// Слой 5
	this.instance_6 = new lib.mak2();
	this.instance_6.setTransform(102.5,-160.5,1.154,0.698);
	this.instance_6._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(70).to({_off:false},0).wait(81).to({x:270.5,y:-127.5,alpha:0.012},7).to({_off:true},1).wait(1));

	// Слой 4
	this.instance_7 = new lib.mak2();
	this.instance_7.setTransform(145.5,-170.5,1.154,0.698);
	this.instance_7._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(33).to({_off:false},0).wait(118).to({x:313.5,y:-137.5,alpha:0.012},7).to({_off:true},1).wait(1));

	// Слой 2
	this.instance_8 = new lib.plate();
	this.instance_8.setTransform(365.5,-61.5);
	this.instance_8.alpha = 0.012;
	this.instance_8._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(12).to({_off:false},0).to({x:143.5,y:-177.4,alpha:1},14).wait(125).to({x:311.5,y:-144.4,alpha:0.012},7).to({_off:true},1).wait(1));

	// тыква зад
	this.instance_9 = new lib.pumpkin_back();
	this.instance_9.setTransform(-9.5,5.6);
	this.instance_9.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(160));

	// свеча
	this.instance_10 = new lib.candle2();
	this.instance_10.setTransform(-233.5,38.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(160));

	// нож
	this.instance_11 = new lib.knife();
	this.instance_11.setTransform(153,120.5,1,1,-20.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(160));

	// тыква верх
	this.instance_12 = new lib.pumpkin_front_part2();
	this.instance_12.setTransform(-67.2,-0.8,1,1,-5);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(160));

	// стол
	this.instance_13 = new lib.table_2_img();
	this.instance_13.setTransform(-346,50.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(160));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-346,-284.2,699,584.7);
p.frameBounds = [rect, new cjs.Rectangle(-346,-275.7,699,576.2), new cjs.Rectangle(-346,-267.2,699,567.7), new cjs.Rectangle(-346,-258.4,699,558.9), new cjs.Rectangle(-346,-249.5,699,550), new cjs.Rectangle(-346,-240.4,699,540.9), new cjs.Rectangle(-346,-231,699,531.5), new cjs.Rectangle(-346,-221.5,699,522), new cjs.Rectangle(-346,-211.7,699,512.2), new cjs.Rectangle(-346,-201.6,699,502.1), new cjs.Rectangle(-346,-191.4,699,491.9), new cjs.Rectangle(-346,-180.9,699,481.4), new cjs.Rectangle(-346,-170.2,823.5,470.7), new cjs.Rectangle(-346,-183.8,807.7,484.3), new cjs.Rectangle(-346,-197.7,791.8,498.2), new cjs.Rectangle(-346,-211.2,776,511.7), new cjs.Rectangle(-346,-224.2,760.1,524.7), new cjs.Rectangle(-346,-237.3,744.2,537.8), new cjs.Rectangle(-346,-250.1,728.4,550.6), new cjs.Rectangle(-346,-262.7,712.5,563.2), new cjs.Rectangle(-346,-274.7,699,575.2), new cjs.Rectangle(-346,-286.9,699,587.3), new cjs.Rectangle(-346,-298.8,699,599.3), new cjs.Rectangle(-346,-310.5,699,611), new cjs.Rectangle(-346,-321.8,699,622.3), new cjs.Rectangle(-346,-333.2,699,633.7), new cjs.Rectangle(-346,-344.7,699,645.2), new cjs.Rectangle(-346,-346.4,699,646.9), new cjs.Rectangle(-346,-348.6,699,649.1), new cjs.Rectangle(-346,-350.4,699,650.8), new cjs.Rectangle(-346,-352.5,699,653), new cjs.Rectangle(-346,-354.1,699,654.6), new cjs.Rectangle(-346,-356,699,656.5), new cjs.Rectangle(-346,-357.9,699,658.3), new cjs.Rectangle(-346,-345.1,699,645.6), new cjs.Rectangle(-346,-332.1,699,632.6), new cjs.Rectangle(-346,-319.5,699,620), new cjs.Rectangle(-346,-306.2,699,606.7), new cjs.Rectangle(-346,-293.3,699,593.8), new cjs.Rectangle(-346,-279.9,699,580.3), new cjs.Rectangle(-346,-271.2,699,571.7), new cjs.Rectangle(-346,-259.8,699,560.3), new cjs.Rectangle(-346,-252.4,699,552.9), new cjs.Rectangle(-346,-245.2,699,545.7), rect=new cjs.Rectangle(-346,-240.4,699,540.9), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-346,-248.1,699,548.6), new cjs.Rectangle(-346,-262.7,699,563.2), new cjs.Rectangle(-346,-277,699,577.5), new cjs.Rectangle(-346,-291,699,591.5), new cjs.Rectangle(-346,-304.7,699,605.2), new cjs.Rectangle(-346,-318.2,699,618.7), new cjs.Rectangle(-346,-331.4,699,631.9), new cjs.Rectangle(-346,-344.7,699,645.2), new cjs.Rectangle(-346,-346.4,699,646.9), new cjs.Rectangle(-346,-348.6,699,649.1), new cjs.Rectangle(-346,-350.4,699,650.8), new cjs.Rectangle(-346,-352.5,699,653), new cjs.Rectangle(-346,-354.1,699,654.6), new cjs.Rectangle(-346,-356,699,656.5), new cjs.Rectangle(-346,-357.9,699,658.3), new cjs.Rectangle(-346,-343.1,699,643.6), new cjs.Rectangle(-346,-328.2,699,628.7), new cjs.Rectangle(-346,-313.1,699,613.6), new cjs.Rectangle(-346,-297.8,699,598.3), new cjs.Rectangle(-346,-282.4,699,582.8), new cjs.Rectangle(-346,-271.2,699,571.7), new cjs.Rectangle(-346,-259.8,699,560.3), new cjs.Rectangle(-346,-252.4,699,552.9), new cjs.Rectangle(-346,-245.2,699,545.7), rect=new cjs.Rectangle(-346,-240.4,699,540.9), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-346,-248.1,699,548.6), new cjs.Rectangle(-346,-262.7,699,563.2), new cjs.Rectangle(-346,-277,699,577.5), new cjs.Rectangle(-346,-291,699,591.5), new cjs.Rectangle(-346,-304.7,699,605.2), new cjs.Rectangle(-346,-318.2,699,618.7), new cjs.Rectangle(-346,-331.4,699,631.9), new cjs.Rectangle(-346,-344.7,699,645.2), new cjs.Rectangle(-346,-349.7,699,650.2), new cjs.Rectangle(-346,-355.2,699,655.7), new cjs.Rectangle(-346,-360.2,699,660.7), new cjs.Rectangle(-346,-365.6,699,666.1), new cjs.Rectangle(-346,-370.5,699,671), new cjs.Rectangle(-346,-375.7,699,676.2), new cjs.Rectangle(-346,-380.9,699,681.3), new cjs.Rectangle(-346,-362.2,699,662.7), new cjs.Rectangle(-346,-343.5,699,644), new cjs.Rectangle(-346,-324.6,699,625.1), new cjs.Rectangle(-346,-305.4,699,605.9), new cjs.Rectangle(-346,-286.2,699,586.7), new cjs.Rectangle(-346,-271.2,699,571.7), new cjs.Rectangle(-346,-259.8,699,560.3), new cjs.Rectangle(-346,-252.4,699,552.9), new cjs.Rectangle(-346,-245.2,699,545.7), rect=new cjs.Rectangle(-346,-240.4,699,540.9), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-346,-248.1,699,548.6), new cjs.Rectangle(-346,-262.7,699,563.2), new cjs.Rectangle(-346,-277,699,577.5), new cjs.Rectangle(-346,-291,699,591.5), new cjs.Rectangle(-346,-304.7,699,605.2), new cjs.Rectangle(-346,-318.2,699,618.7), new cjs.Rectangle(-346,-331.4,699,631.9), new cjs.Rectangle(-346,-344.7,699,645.2), new cjs.Rectangle(-346,-348.3,699,648.8), new cjs.Rectangle(-346,-352.3,699,652.8), new cjs.Rectangle(-346,-356,699,656.5), new cjs.Rectangle(-346,-359.9,699,660.3), new cjs.Rectangle(-346,-363.4,699,663.8), new cjs.Rectangle(-346,-367.1,699,667.6), new cjs.Rectangle(-346,-370.9,699,671.3), new cjs.Rectangle(-346,-359.8,699,660.3), new cjs.Rectangle(-346,-348.9,699,649.4), new cjs.Rectangle(-346,-337.7,699,638.2), new cjs.Rectangle(-346,-325.9,699,626.3), new cjs.Rectangle(-346,-326,699,626.5), new cjs.Rectangle(-346,-328.6,699,629.1), new cjs.Rectangle(-346,-331.3,699,631.8), new cjs.Rectangle(-346,-333.5,699,634), new cjs.Rectangle(-346,-335.5,699,636), new cjs.Rectangle(-346,-330.3,699,630.8), new cjs.Rectangle(-346,-325.4,699,625.8), new cjs.Rectangle(-362.6,-320,715.6,620.5), new cjs.Rectangle(-387.7,-314.7,740.8,615.2), new cjs.Rectangle(-412.6,-309,788.2,609.5), new cjs.Rectangle(-437.3,-303.3,836.9,603.8), new cjs.Rectangle(-462,-297.7,885.5,598.2), new cjs.Rectangle(-346,-110.4,699,410.9)];


(lib.animation4_7 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// ложка
	this.instance = new lib.spoon();
	this.instance.setTransform(-193.5,113.4,1,1,-15);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:8.5,x:-161.5,y:-194.5},9).wait(1));

	// сок
	this.instance_1 = new lib.mak3();
	this.instance_1.setTransform(-6.5,-78.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(10));

	// тыква перед
	this.instance_2 = new lib.pumpkin_front_part1();
	this.instance_2.setTransform(-9.5,5.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(10));

	// тыква зад
	this.instance_3 = new lib.pumpkin_back();
	this.instance_3.setTransform(-9.5,5.6);
	this.instance_3.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(10));

	// свеча
	this.instance_4 = new lib.candle2();
	this.instance_4.setTransform(-233.5,38.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(10));

	// нож
	this.instance_5 = new lib.knife();
	this.instance_5.setTransform(153,120.5,1,1,-20.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(10));

	// тыква верх
	this.instance_6 = new lib.pumpkin_front_part2();
	this.instance_6.setTransform(-67.2,-0.8,1,1,-5);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(10));

	// стол
	this.instance_7 = new lib.table_2_img();
	this.instance_7.setTransform(-346,50.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-346,-110.4,699,410.9);
p.frameBounds = [rect, rect, rect, rect, rect, new cjs.Rectangle(-346,-133,699,433.5), new cjs.Rectangle(-346,-164.5,699,465), new cjs.Rectangle(-346,-204.6,699,505.1), new cjs.Rectangle(-346,-244.3,699,544.8), new cjs.Rectangle(-346,-284.2,699,584.7)];


(lib.animation4_5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_119 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(119).call(this.frame_119).wait(1));

	// тыква верх
	this.instance = new lib.pumpkin_front_part2();
	this.instance.setTransform(-10.2,-162.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(91).to({rotation:-20,x:-70.2,y:-219.7},12).to({_off:true},1).wait(16));

	// нож
	this.instance_1 = new lib.knife();
	this.instance_1.setTransform(-289.5,-13.5,1,1,-48.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({rotation:-40.8,x:-228.5,y:-31.5},6).to({x:-145.6,y:-51.5},7).to({y:-34.5},8).to({rotation:-55.8,x:-79.6,y:-61.5},9).to({x:-60,y:-26.5},10).to({rotation:-85.8,x:6,y:-41.5},11).to({rotation:-95.3,x:46,y:-6.5},10).to({rotation:-110.3,x:83,y:-42.5},9).to({x:149,y:-9.5},8).to({x:184,y:-3.5},13).to({rotation:-20.3,x:153,y:120.5},14).to({rotation:-20.3},1).wait(14));

	// Слой 2
	this.instance_2 = new lib.mak3();
	this.instance_2.setTransform(-6.5,-104.5);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(45).to({_off:false},0).to({y:-78.5},29).wait(46));

	// ложка
	this.instance_3 = new lib.spoon();
	this.instance_3.setTransform(-193.5,113.4,1,1,-15);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(120));

	// тыква перед
	this.instance_4 = new lib.pumpkin_front_part1();
	this.instance_4.setTransform(-9.5,5.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(120));

	// тыква зад
	this.instance_5 = new lib.pumpkin_back();
	this.instance_5.setTransform(-9.5,5.6);
	this.instance_5.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(120));

	// свеча
	this.instance_6 = new lib.candle2();
	this.instance_6.setTransform(-233.5,38.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(120));

	// тыква верх
	this.instance_7 = new lib.pumpkin_front_part2();
	this.instance_7.setTransform(-70.2,-219.7,1,1,-20);
	this.instance_7._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(104).to({_off:false},0).to({rotation:-5,x:-67.2,y:-0.8},15).wait(1));

	// стол
	this.instance_8 = new lib.table_2_img();
	this.instance_8.setTransform(-346,50.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(120));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-398.1,-238.2,751.1,538.7);
p.frameBounds = [rect, new cjs.Rectangle(-390,-238.2,743,538.7), new cjs.Rectangle(-381.8,-238.2,734.9,538.7), new cjs.Rectangle(-373.6,-238.2,726.7,538.7), new cjs.Rectangle(-365.3,-238.2,718.4,538.7), new cjs.Rectangle(-356.9,-238.2,710,538.7), new cjs.Rectangle(-348.8,-238.2,701.9,538.7), rect=new cjs.Rectangle(-346,-238.2,699,538.7), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-346,-246.8,699,547.3), new cjs.Rectangle(-346,-255.9,699,556.4), new cjs.Rectangle(-346,-264.4,699,564.8), new cjs.Rectangle(-346,-273.3,699,573.8), new cjs.Rectangle(-346,-282.1,699,582.6), new cjs.Rectangle(-346,-290.3,699,590.8), new cjs.Rectangle(-346,-299,699,599.5), new cjs.Rectangle(-346,-307.5,699,608), new cjs.Rectangle(-346,-315.5,699,616), new cjs.Rectangle(-346,-323.9,699,624.3), new cjs.Rectangle(-346,-332.2,699,632.7), rect=new cjs.Rectangle(-346,-340.4,699,640.8), rect, new cjs.Rectangle(-346,-323.4,699,623.8), new cjs.Rectangle(-346,-306.8,699,607.3), new cjs.Rectangle(-346,-290.2,699,590.7), new cjs.Rectangle(-346,-273.6,699,574.1), new cjs.Rectangle(-346,-256.8,699,557.3), new cjs.Rectangle(-346,-240.1,699,540.6), new cjs.Rectangle(-346,-223.4,699,523.9), new cjs.Rectangle(-346,-206.6,699,507.1), new cjs.Rectangle(-346,-189.7,699,490.2), new cjs.Rectangle(-346,-172.9,699,473.4), new cjs.Rectangle(-346,-156,699,456.5), new cjs.Rectangle(-346,-139.2,699,439.7), new cjs.Rectangle(-346,-122.2,699,422.7), rect=new cjs.Rectangle(-346,-110.4,699,410.9), rect];


(lib.animation4_3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// нож
	this.instance = new lib.knife();
	this.instance.setTransform(123.5,132.4,1,1,-9.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:-48.5,x:-289.5,y:-13.5},9).wait(1));

	// ложка
	this.instance_1 = new lib.spoon();
	this.instance_1.setTransform(-193.5,113.4,1,1,-15);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(10));

	// тыква перед
	this.instance_2 = new lib.pumpkin_front_part1();
	this.instance_2.setTransform(-9.5,5.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(10));

	// тыква верх
	this.instance_3 = new lib.pumpkin_front_part2();
	this.instance_3.setTransform(-10.2,-162.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(10));

	// тыква зад
	this.instance_4 = new lib.pumpkin_back();
	this.instance_4.setTransform(-9.5,5.6);
	this.instance_4.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(10));

	// свеча
	this.instance_5 = new lib.candle2();
	this.instance_5.setTransform(-233.5,38.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(10));

	// стол
	this.instance_6 = new lib.table_2_img();
	this.instance_6.setTransform(-346,50.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-346,-238.2,699,538.7);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-358.8,-238.2,711.8,538.7), new cjs.Rectangle(-398.1,-238.2,751.1,538.7)];


(lib.animation4_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 3
	this.instance = new lib.pum0();
	this.instance.setTransform(-128.5,-63.1,0.765,0.765);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 4
	this.instance_1 = new lib.table_1_img();
	this.instance_1.setTransform(-339.5,14.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 2
	this.instance_2 = new lib.harley_0_mc();
	this.instance_2.setTransform(223,23.4,1,1,0,0,0,0,-52.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 6
	this.instance_3 = new lib.room_deco1_img();
	this.instance_3.setTransform(-398.5,-299.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 1
	this.instance_4 = new lib.background_1_img();
	this.instance_4.setTransform(-600,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,600.5);
p.frameBounds = [rect];


(lib.animation3_25 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// тыква верх
	this.instance = new lib.pumpkin_front_part2();
	this.instance.setTransform(-67.2,-212.8,1,1,-5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:0,x:-10.1,y:-163.8},9).wait(1));

	// рот2
	this.instance_1 = new lib.pumpkin3_part3();
	this.instance_1.setTransform(-15,38.9);

	this.instance_2 = new lib.pumpkin3_part4();
	this.instance_2.setTransform(-9.6,7.4);

	this.instance_3 = new lib.pumpkin3_part8();
	this.instance_3.setTransform(57.8,-63.1);

	this.instance_4 = new lib.pumpkin3_part6();
	this.instance_4.setTransform(-82.6,-62.1);

	this.instance_5 = new lib.pumpkin3_part1();
	this.instance_5.setTransform(-9.5,5.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1}]}).wait(10));

	// Слой 2
	this.instance_6 = new lib.l1();
	this.instance_6.setTransform(-12.5,4.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(10));

	// свет в тыкве
	this.instance_7 = new lib.pumpkin_light1();
	this.instance_7.setTransform(-9.2,5.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(10));

	// свеча
	this.instance_8 = new lib.candle2_1();
	this.instance_8.setTransform(-8.5,66.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(10));

	// тыква зад
	this.instance_9 = new lib.pumpkin_back();
	this.instance_9.setTransform(-9.5,5.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(10));

	// стол
	this.instance_10 = new lib.table_2_img();
	this.instance_10.setTransform(-346,50.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-346,-300.6,699,601.1);
p.frameBounds = [rect, new cjs.Rectangle(-346,-293.5,699,594), new cjs.Rectangle(-346,-286.8,699,587.3), new cjs.Rectangle(-346,-280.2,699,580.7), new cjs.Rectangle(-346,-273.4,699,573.9), new cjs.Rectangle(-346,-266.3,699,566.8), new cjs.Rectangle(-346,-259.6,699,560.1), new cjs.Rectangle(-346,-252.8,699,553.3), new cjs.Rectangle(-346,-246.1,699,546.6), new cjs.Rectangle(-346,-239.3,699,539.8)];


(lib.animation3_23 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// рот2
	this.instance = new lib.pumpkin3_part3();
	this.instance.setTransform(-15,38.9);

	this.instance_1 = new lib.pumpkin3_part4();
	this.instance_1.setTransform(-9.6,7.4);

	this.instance_2 = new lib.pumpkin3_part8();
	this.instance_2.setTransform(57.8,-63.1);

	this.instance_3 = new lib.pumpkin3_part6();
	this.instance_3.setTransform(-82.6,-62.1);

	this.instance_4 = new lib.pumpkin3_part1();
	this.instance_4.setTransform(-9.5,5.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(10));

	// Слой 2
	this.instance_5 = new lib.l1();
	this.instance_5.setTransform(-12.5,4.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(10));

	// свет в тыкве
	this.instance_6 = new lib.pumpkin_light1();
	this.instance_6.setTransform(-9.2,5.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(10));

	// свеча
	this.instance_7 = new lib.candle2_1();
	this.instance_7.setTransform(-8.5,66.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(10));

	// тыква зад
	this.instance_8 = new lib.pumpkin_back();
	this.instance_8.setTransform(-9.5,5.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(10));

	// тыква верх
	this.instance_9 = new lib.pumpkin_front_part2();
	this.instance_9.setTransform(-67.2,-0.8,1,1,-5);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).to({y:-212.8},9).wait(1));

	// стол
	this.instance_10 = new lib.table_2_img();
	this.instance_10.setTransform(-346,50.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-346,-110.4,699,410.9);
p.frameBounds = [rect, new cjs.Rectangle(-346,-111.7,699,412.2), new cjs.Rectangle(-346,-135.3,699,435.8), new cjs.Rectangle(-346,-158.8,699,459.3), new cjs.Rectangle(-346,-182.4,699,482.9), new cjs.Rectangle(-346,-206,699,506.5), new cjs.Rectangle(-346,-229.5,699,530), new cjs.Rectangle(-346,-253.1,699,553.6), new cjs.Rectangle(-346,-276.6,699,577.1), new cjs.Rectangle(-346,-300.6,699,601.1)];


(lib.animation3_21 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_72 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(72).call(this.frame_72).wait(1));

	// рот2
	this.instance = new lib.pumpkin3_part3();
	this.instance.setTransform(-15,38.9);

	this.instance_1 = new lib.pumpkin3_part4();
	this.instance_1.setTransform(-9.6,7.4);

	this.instance_2 = new lib.pumpkin3_part8();
	this.instance_2.setTransform(57.8,-63.1);

	this.instance_3 = new lib.pumpkin3_part6();
	this.instance_3.setTransform(-82.6,-62.1);

	this.instance_4 = new lib.pumpkin3_part1();
	this.instance_4.setTransform(-9.5,5.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(73));

	// свеча
	this.instance_5 = new lib.lighter();
	this.instance_5.setTransform(411.5,-139.5);
	this.instance_5.alpha = 0.012;
	this.instance_5._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(8).to({_off:false},0).to({rotation:-60,x:77.5,y:-255.5,alpha:1},22).wait(15).to({rotation:0,x:411.5,y:-139.5,alpha:0.012},11).to({_off:true},1).wait(16));

	// Слой 2
	this.instance_6 = new lib.l1();
	this.instance_6.setTransform(-12.5,4.6);
	this.instance_6._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(61).to({_off:false},0).wait(12));

	// свет в тыкве
	this.instance_7 = new lib.pumpkin_light1();
	this.instance_7.setTransform(-9.2,5.8);
	this.instance_7.alpha = 0.012;
	this.instance_7._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(53).to({_off:false},0).to({alpha:1},8).wait(12));

	// свеча
	this.instance_8 = new lib.candle2();
	this.instance_8.setTransform(-233.5,38.5);

	this.instance_9 = new lib.candle2_1();
	this.instance_9.setTransform(-18.5,-183.5);
	this.instance_9._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_8).to({x:-222.5,y:-199.5},8).to({_off:true,x:-18.5,y:-183.5},22).wait(43));
	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(8).to({_off:false},22).wait(15).to({x:-8.5,y:66.5},12).wait(16));

	// тыква зад
	this.instance_10 = new lib.pumpkin_back();
	this.instance_10.setTransform(-9.5,5.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(73));

	// тыква верх
	this.instance_11 = new lib.pumpkin_front_part2();
	this.instance_11.setTransform(-67.2,-0.8,1,1,-5);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(73));

	// стол
	this.instance_12 = new lib.table_2_img();
	this.instance_12.setTransform(-346,50.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(73));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-346,-110.4,699,410.9);
p.frameBounds = [rect, rect, rect, new cjs.Rectangle(-346,-119.8,699,420.3), new cjs.Rectangle(-346,-149.6,699,450.1), new cjs.Rectangle(-346,-179.3,699,479.8), new cjs.Rectangle(-346,-209.1,699,509.6), new cjs.Rectangle(-346,-238.8,699,539.3), new cjs.Rectangle(-346,-268.6,857.5,569.1), new cjs.Rectangle(-346,-267.8,845.3,568.3), new cjs.Rectangle(-346,-267.1,833.2,567.6), new cjs.Rectangle(-346,-266.4,820.8,566.8), new cjs.Rectangle(-346,-265.7,808.1,566.2), new cjs.Rectangle(-346,-266.7,795.3,567.2), new cjs.Rectangle(-346,-269.7,782,570.2), new cjs.Rectangle(-346,-275.6,768.6,576.1), new cjs.Rectangle(-346,-284.1,755,584.6), new cjs.Rectangle(-346,-292.5,741,593), new cjs.Rectangle(-346,-300.6,726.7,601.1), new cjs.Rectangle(-346,-308.2,712.1,608.7), new cjs.Rectangle(-346,-315.9,699,616.3), new cjs.Rectangle(-346,-323.2,699,623.7), new cjs.Rectangle(-346,-330.3,699,630.8), new cjs.Rectangle(-346,-337.1,699,637.6), new cjs.Rectangle(-346,-343.7,699,644.2), new cjs.Rectangle(-346,-349.9,699,650.4), new cjs.Rectangle(-346,-355.9,699,656.4), new cjs.Rectangle(-346,-361.6,699,662.1), new cjs.Rectangle(-346,-367.1,699,667.6), new cjs.Rectangle(-346,-372.2,699,672.7), rect=new cjs.Rectangle(-346,-377.3,699,677.8), rect, rect=new cjs.Rectangle(-346,-377.1,699,677.6), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-346,-377.3,699,677.8), new cjs.Rectangle(-346,-367.1,699,667.6), new cjs.Rectangle(-346,-355.9,699,656.4), new cjs.Rectangle(-346,-343.7,699,644.2), new cjs.Rectangle(-346,-330.3,699,630.8), new cjs.Rectangle(-346,-315.8,699,616.3), new cjs.Rectangle(-346,-300.6,726.7,601.1), new cjs.Rectangle(-346,-284.1,755,584.6), new cjs.Rectangle(-346,-269.7,782.1,570.2), new cjs.Rectangle(-346,-263.3,808.2,563.8), new cjs.Rectangle(-346,-256,833.2,556.5), new cjs.Rectangle(-346,-247.8,857.5,548.3), rect=new cjs.Rectangle(-346,-110.4,699,410.9), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation3_19 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_319 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(319).call(this.frame_319).wait(1));

	// рот3
	this.instance = new lib.pumpkin3_part10();
	this.instance.setTransform(-15,38.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(300).to({rotation:19.5,y:162.5,alpha:0.012},9).to({_off:true},1).wait(10));

	// Слой 2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	var mask_graphics_0 = new cjs.Graphics().p("EhgYAamMAAAg1MMBEXAAMIAAAAQACBnAOBXQATBvAjAxQAfArAxAUQATAHA+AOQAuAJARATQAaAZAAA6QAAAPgIAoQgHApAAAMQAAApAoAVQAdAPAkAAQAWAAAtgKQAsgKAzAJQAzAJAXBFQAYBFAcAwQAcAwAiAIIAyAKIBDgMQAjgGAogNQAngNArgGQArgHAwATQAwATAmAZQAmAYBUAqQBTAqA0gJQAzgJBpg1QBog1AsAAQAqAABPAhQBQAgA3AHQA4AGApgiQAqgiArhCQArhCAdgYQAugnBKAAQAMAAB2AKQBAAAAggXQAggXAIhNQAHhOAIgjQAShPBAAAQAXAAAgAIQAhAJAzAIQAzAIApiiQApijAGjIMBM3AAAMAAAA1Mg");
	var mask_graphics_168 = new cjs.Graphics().p("AolfjQhqhSgvgBQgvgCgcAOQgcANg/AkQgzAkgtgBQgtgBgVghQgVgggUg2QgWg5gOgSQgbgjgxAAQgTAAg9AeQg8AegZAAQgjAAgOgnQgHgUgGg/QgGg9gKgXQgRgngoAAQgeAAgyARQgxASgkAAQhKAAghg+QgKgRgRgpQgTglgWgXMhEcgAMMAAyg3pMDBFAD6MgBGAzvMhM3AAAQg2AWgTBAQgUBBgbAqQgbArg2gEQg2gEghgMQgigNgkgBQglgCgbAmQgcAlgZA5QgdBCgRAUQgSAVgfADQgfADhOgjQhOgig0ABQg0ABgaAxQgaAygdAoQgYAggoAXIgRAIQgOAHgJAAQgnAAhQhDQhOhEgzAAQhKAAhoBfQg6A0gRANQgpAeggAAQgnAAhphTg");

	this.timeline.addTween(cjs.Tween.get(mask).to({graphics:mask_graphics_0,x:13,y:153.7}).wait(142).to({graphics:null,x:0,y:0}).wait(26).to({graphics:mask_graphics_168,x:16.5,y:-162.7}).wait(143).to({graphics:null,x:0,y:0}).wait(9));

	// нож
	this.instance_1 = new lib.knife();
	this.instance_1.setTransform(-202.7,11.3,1,1,-24.5,0,0,143.2,1.4);

	this.instance_1.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({x:-157.7,y:-10.7},6).to({rotation:-46.3,x:-145.3,y:7},7).to({regX:143.1,regY:1.3,rotation:-69.5,x:-131.5},8).to({regY:1.4,rotation:-35.5,x:-114.5,y:20.1},6).to({rotation:-15.3,x:-114.4,y:45},7).to({rotation:-60.3},6).to({regY:1.5,rotation:-86,x:-103.3,y:32},6).to({regY:1.4,rotation:-53.6,x:-87.4,y:38},6).to({regY:1.5,rotation:-20.9,x:-68.3,y:74},7).to({rotation:-99.6,y:44.9},7).to({regX:143,rotation:-69.6,x:-37.3},7).to({rotation:-58.6,x:-7.2,y:63.9},8).to({regY:1.6,rotation:-106.3,y:53.9},6).to({rotation:-85.4,x:19.7,y:44.9},5).to({regY:1.7,rotation:-66.9,x:50.8,y:58.4},7).to({rotation:-122.7,x:41.8,y:44.4},8).to({x:56.8,y:38.4},6).to({rotation:-85.9,x:91.8},7).to({rotation:-135.6,x:95.8,y:25.4},6).to({regY:1.6,rotation:-105.6,x:117.7,y:12.4},6).to({rotation:-172.4,y:-13.6},9).to({x:156.7,y:-10.4},4).to({rotation:0,skewX:0.4,skewY:-179.6,y:-10.3},1).to({skewX:-33.3,skewY:-213.3,x:-24.2,y:-135.2},8).to({x:-165.2,y:-14.2},14).to({skewX:-25.6,skewY:-205.6,x:-159.8,y:4.7},7).to({skewX:-62.3,skewY:-242.3,x:-157.9,y:19.3},7).to({x:-140.9},7).to({regY:1.7,skewX:-48.5,skewY:-228.5,x:-132.3,y:36.4},7).to({skewX:-64.8,skewY:-244.8,x:-121.3,y:47.4},7).to({regY:1.6,skewX:-54.3,skewY:-234.3,x:-101.8,y:37.7},7).to({regY:1.7,skewX:-46.8,skewY:-226.8,x:-92.8,y:54.7},9).to({skewX:-76.8,skewY:-256.8,x:-77.7,y:57.2},6).to({skewY:-256.8,x:-57.7,y:50.2},6).to({x:-38.7,y:74.7},7).to({x:-16.2,y:52.7},6).to({skewX:-66.1,skewY:-246.1,x:-1.7,y:62.2},6).to({skewX:-75.1,skewY:-255.1,x:26.8,y:72.3},6).to({x:45.8,y:50.3},6).to({skewX:-64.9,skewY:-244.9,x:64.7,y:56.2},7).to({skewX:-88.9,skewY:-268.9,x:82.8,y:60.7},7).to({x:96.8,y:36.2},7).to({skewX:-77.2,skewY:-257.2,x:110.8},8).to({skewX:-93.4,skewY:-273.4,x:137.3,y:-8.3},9).to({skewX:-55.5,skewY:-235.5,x:140.2,y:-17.3},10).to({skewX:34.5,skewY:-145.5,x:256.2,y:-136.4,alpha:0.012},8).to({_off:true},1).wait(1));

	// рот2
	this.instance_2 = new lib.pumpkin3_part3();
	this.instance_2.setTransform(-15,38.9);
	this.instance_2.alpha = 0.012;
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(25).to({_off:false},0).to({alpha:1},88).wait(207));

	// рот1
	this.instance_3 = new lib.pumpkin3_part2();
	this.instance_3.setTransform(-15.6,35.9);
	this.instance_3.alpha = 0.012;
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(25).to({_off:false},0).to({alpha:1},88).wait(207));

	// глаз1_1
	this.instance_4 = new lib.pumpkin3_part4();
	this.instance_4.setTransform(-9.6,7.4);

	this.instance_5 = new lib.pumpkin3_part5();
	this.instance_5.setTransform(-9.6,-2.1);

	this.instance_6 = new lib.pumpkin3_part8();
	this.instance_6.setTransform(57.8,-63.1);

	this.instance_7 = new lib.pumpkin3_part9();
	this.instance_7.setTransform(55.3,-62.1);

	this.instance_8 = new lib.pumpkin3_part6();
	this.instance_8.setTransform(-82.6,-62.1);

	this.instance_9 = new lib.pumpkin3_part7();
	this.instance_9.setTransform(-81.1,-61.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4}]}).wait(320));

	// тыква вырезан
	this.instance_10 = new lib.pumpkin3_part1();
	this.instance_10.setTransform(-9.5,5.6);
	this.instance_10.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(320));

	// тыква перед
	this.instance_11 = new lib.pumpkin_front_part1();
	this.instance_11.setTransform(-9.5,5.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(320));

	// тыква зад
	this.instance_12 = new lib.pumpkin_back();
	this.instance_12.setTransform(-9.5,5.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(320));

	// свеча
	this.instance_13 = new lib.candle2();
	this.instance_13.setTransform(-233.5,38.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(320));

	// тыква верх
	this.instance_14 = new lib.pumpkin_front_part2();
	this.instance_14.setTransform(-67.2,-0.8,1,1,-5);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(320));

	// стол
	this.instance_15 = new lib.table_2_img();
	this.instance_15.setTransform(-346,50.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(320));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-471.3,-110.4,824.3,410.9);
p.frameBounds = [rect, new cjs.Rectangle(-463.4,-110.4,816.5,410.9), new cjs.Rectangle(-455.9,-110.4,809,410.9), new cjs.Rectangle(-448.4,-110.4,801.5,410.9), new cjs.Rectangle(-440.9,-110.4,794,410.9), new cjs.Rectangle(-433.4,-110.4,786.5,410.9), new cjs.Rectangle(-426.3,-110.4,779.3,410.9), new cjs.Rectangle(-418.4,-110.4,771.4,410.9), new cjs.Rectangle(-410.1,-110.4,763.2,410.9), new cjs.Rectangle(-400.7,-110.4,753.8,410.9), new cjs.Rectangle(-391.1,-110.4,744.2,410.9), new cjs.Rectangle(-380.2,-110.4,733.3,410.9), new cjs.Rectangle(-369.1,-110.4,722.2,410.9), new cjs.Rectangle(-357.5,-110.4,710.6,410.9), rect=new cjs.Rectangle(-346,-110.4,699,410.9), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-358.8,-110.4,711.8,410.9), new cjs.Rectangle(-365.8,-110.4,718.8,410.9), new cjs.Rectangle(-372.2,-110.4,725.2,410.9), new cjs.Rectangle(-378.3,-110.4,731.4,410.9), new cjs.Rectangle(-383.8,-110.4,736.8,410.9), new cjs.Rectangle(-388.2,-110.4,741.3,410.9), new cjs.Rectangle(-392.3,-110.4,745.4,410.9), new cjs.Rectangle(-395.6,-110.4,748.6,410.9), new cjs.Rectangle(-385.5,-110.4,738.5,410.9), new cjs.Rectangle(-371,-110.4,724,410.9), new cjs.Rectangle(-352,-110.4,705,410.9), rect=new cjs.Rectangle(-346,-110.4,699,410.9), rect, new cjs.Rectangle(-346,-110.4,699,412.4), new cjs.Rectangle(-346,-110.4,699,418.8), new cjs.Rectangle(-346,-110.4,699,423.9), new cjs.Rectangle(-346,-110.4,699,427.4), new cjs.Rectangle(-346,-110.4,699,429.4), new cjs.Rectangle(-346,-110.4,699,430), new cjs.Rectangle(-346,-110.4,699,428.9), new cjs.Rectangle(-346,-110.4,699,428.3), new cjs.Rectangle(-346,-110.4,699,425.1), new cjs.Rectangle(-346,-110.4,699,419.6), new cjs.Rectangle(-346,-110.4,699,411.4), rect=new cjs.Rectangle(-346,-110.4,699,410.9), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-346,-110.4,699,414.7), rect=new cjs.Rectangle(-346,-110.4,699,434.4), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect=new cjs.Rectangle(-346,-110.4,699,429.2), rect, new cjs.Rectangle(-346,-110.4,699,429.5), rect=new cjs.Rectangle(-346,-110.4,699,429.2), rect, new cjs.Rectangle(-346,-110.4,699,428.7), new cjs.Rectangle(-346,-110.4,699,428.3), new cjs.Rectangle(-346,-110.4,699,427.5), new cjs.Rectangle(-346,-110.4,699,427.2), rect=new cjs.Rectangle(-346,-110.4,699,434.4), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-346,-110.4,699,422.8), rect=new cjs.Rectangle(-346,-110.4,699,410.9), rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-346,-110.4,699,411.7), new cjs.Rectangle(-346,-110.4,699,421), new cjs.Rectangle(-346,-110.4,699,428.1), new cjs.Rectangle(-346,-110.4,699,432.9), rect=new cjs.Rectangle(-346,-110.4,699,434.4), rect, rect, new cjs.Rectangle(-346,-110.4,699,433.4), new cjs.Rectangle(-346,-110.4,699,427.9), new cjs.Rectangle(-346,-110.4,699,416.5), rect=new cjs.Rectangle(-346,-110.4,699,410.9), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-346,-110.4,701.4,410.9), new cjs.Rectangle(-346,-110.4,719.8,410.9), new cjs.Rectangle(-346,-110.4,734.3,410.9), new cjs.Rectangle(-346,-110.4,744.2,410.9), new cjs.Rectangle(-346,-110.4,749.4,410.9), new cjs.Rectangle(-346,-110.4,759,410.9), new cjs.Rectangle(-346,-110.4,768.8,410.9), new cjs.Rectangle(-346,-110.4,778.5,410.9), new cjs.Rectangle(-346,-110.4,788.4,410.9), new cjs.Rectangle(-346,-110.4,788.8,410.9), new cjs.Rectangle(-346,-110.4,766.4,410.9), new cjs.Rectangle(-346,-110.4,742.8,410.9), new cjs.Rectangle(-346,-136.5,717.8,437), new cjs.Rectangle(-346,-172.3,699,472.8), new cjs.Rectangle(-346,-207.5,699,508), new cjs.Rectangle(-346,-242,699,542.5), new cjs.Rectangle(-346,-275.9,699,576.3), new cjs.Rectangle(-346,-309,699,609.5), new cjs.Rectangle(-346,-300.1,699,600.6), new cjs.Rectangle(-346,-291.5,699,592), new cjs.Rectangle(-346,-282.8,699,583.3), new cjs.Rectangle(-346,-274.2,699,574.7), new cjs.Rectangle(-346,-265.6,699,566.1), new cjs.Rectangle(-346,-256.9,699,557.4), new cjs.Rectangle(-346,-248.3,699,548.8), new cjs.Rectangle(-346,-239.6,699,540.1), new cjs.Rectangle(-346,-231,699,531.5), new cjs.Rectangle(-346,-222.3,699,522.8), new cjs.Rectangle(-346,-213.7,699,514.2), new cjs.Rectangle(-346,-205.1,699,505.6), new cjs.Rectangle(-346,-196.4,699,496.9), new cjs.Rectangle(-346,-188,699,488.5), new cjs.Rectangle(-346,-180.3,699,480.8), new cjs.Rectangle(-346,-173.3,699,473.8), new cjs.Rectangle(-346,-165.6,699,466.1), new cjs.Rectangle(-346,-158.6,699,459.1), new cjs.Rectangle(-346,-151.6,699,452.1), new cjs.Rectangle(-346,-143.6,699,444.1), new cjs.Rectangle(-346,-136.8,699,437.3), new cjs.Rectangle(-346,-156.6,699,457.1), new cjs.Rectangle(-346,-175.4,699,475.9), new cjs.Rectangle(-346,-192.5,699,493), new cjs.Rectangle(-346,-208.1,699,508.6), new cjs.Rectangle(-346,-221.8,699,522.3), new cjs.Rectangle(-346,-233.4,699,533.9), new cjs.Rectangle(-346,-243.2,699,543.7), rect=new cjs.Rectangle(-346,-243,699,543.5), rect, rect, rect, rect, rect, new cjs.Rectangle(-346,-243.2,699,543.7), new cjs.Rectangle(-346,-236.4,699,536.9), new cjs.Rectangle(-346,-229.5,699,530), new cjs.Rectangle(-346,-222.2,699,522.7), new cjs.Rectangle(-346,-214.8,699,515.3), new cjs.Rectangle(-346,-207,699,507.5), new cjs.Rectangle(-346,-198.8,699,499.3), new cjs.Rectangle(-346,-191.2,699,491.7), new cjs.Rectangle(-346,-196.2,699,496.7), new cjs.Rectangle(-346,-200.9,699,501.4), new cjs.Rectangle(-346,-205.3,699,505.8), new cjs.Rectangle(-346,-209.8,699,510.3), new cjs.Rectangle(-346,-213.4,699,513.9), new cjs.Rectangle(-346,-216.5,699,517), new cjs.Rectangle(-346,-219.8,699,520.3), new cjs.Rectangle(-346,-218.2,699,518.7), new cjs.Rectangle(-346,-216.6,699,517.1), new cjs.Rectangle(-346,-214.8,699,515.3), new cjs.Rectangle(-346,-213,699,513.5), new cjs.Rectangle(-346,-210.8,699,511.3), new cjs.Rectangle(-346,-208.5,699,509), new cjs.Rectangle(-346,-206.3,699,506.8), new cjs.Rectangle(-346,-201.6,699,502.1), new cjs.Rectangle(-346,-197.6,699,498.1), new cjs.Rectangle(-346,-193.6,699,494.1), new cjs.Rectangle(-346,-188.9,699,489.4), new cjs.Rectangle(-346,-184.8,699,485.3), new cjs.Rectangle(-346,-180.6,699,481.1), new cjs.Rectangle(-346,-176.5,699,477), new cjs.Rectangle(-346,-171.6,699,472.1), new cjs.Rectangle(-346,-167.6,699,468.1), new cjs.Rectangle(-346,-181.9,699,482.4), new cjs.Rectangle(-346,-194.6,699,495.1), new cjs.Rectangle(-346,-205.4,699,505.9), new cjs.Rectangle(-346,-214.2,699,514.7), new cjs.Rectangle(-346,-220.9,699,521.4), new cjs.Rectangle(-346,-225.8,699,526.3), new cjs.Rectangle(-346,-226.6,699,527.1), new cjs.Rectangle(-346,-227.8,699,528.3), new cjs.Rectangle(-346,-229,699,529.5), new cjs.Rectangle(-346,-230.1,699,530.6), new cjs.Rectangle(-346,-231.3,699,531.8), new cjs.Rectangle(-346,-232.8,699,533.3), new cjs.Rectangle(-346,-229,699,529.5), new cjs.Rectangle(-346,-225.5,699,526), new cjs.Rectangle(-346,-222,699,522.5), new cjs.Rectangle(-346,-218.5,699,519), new cjs.Rectangle(-346,-215,699,515.5), new cjs.Rectangle(-346,-211.5,699,512), new cjs.Rectangle(-346,-208.3,699,508.8), new cjs.Rectangle(-346,-211.7,699,512.2), new cjs.Rectangle(-346,-215.4,699,515.9), new cjs.Rectangle(-346,-219.1,699,519.6), new cjs.Rectangle(-346,-222.7,699,523.2), new cjs.Rectangle(-346,-226.4,699,526.9), new cjs.Rectangle(-346,-230.3,699,530.8), new cjs.Rectangle(-346,-226.9,699,527.4), new cjs.Rectangle(-346,-223.5,699,524), new cjs.Rectangle(-346,-219.7,699,520.2), new cjs.Rectangle(-346,-215.7,699,516.2), new cjs.Rectangle(-346,-211.5,699,512), new cjs.Rectangle(-346,-207.4,699,507.9), new cjs.Rectangle(-346,-207.9,699,508.4), new cjs.Rectangle(-346,-208.5,699,509), new cjs.Rectangle(-346,-208.9,699,509.4), rect=new cjs.Rectangle(-346,-209.2,699,509.7), rect, rect, new cjs.Rectangle(-346,-212.6,699,513.1), new cjs.Rectangle(-346,-216.3,699,516.8), new cjs.Rectangle(-346,-220,699,520.5), new cjs.Rectangle(-346,-223.6,699,524.1), new cjs.Rectangle(-346,-227.3,699,527.8), new cjs.Rectangle(-346,-231.2,699,531.7), new cjs.Rectangle(-346,-228.6,699,529.1), new cjs.Rectangle(-346,-226.1,699,526.6), new cjs.Rectangle(-346,-223.3,699,523.8), new cjs.Rectangle(-346,-220.7,699,521.2), new cjs.Rectangle(-346,-217.5,699,518), new cjs.Rectangle(-346,-214.3,699,514.8), new cjs.Rectangle(-346,-211.2,699,511.7), new cjs.Rectangle(-346,-215.9,699,516.4), new cjs.Rectangle(-346,-220.1,699,520.6), new cjs.Rectangle(-346,-223.1,699,523.6), new cjs.Rectangle(-346,-225.2,699,525.7), rect=new cjs.Rectangle(-346,-226.3,699,526.8), rect, new cjs.Rectangle(-346,-225.5,699,526), new cjs.Rectangle(-346,-228.8,699,529.3), new cjs.Rectangle(-346,-232.3,699,532.8), new cjs.Rectangle(-346,-235.8,699,536.3), new cjs.Rectangle(-346,-239.3,699,539.8), new cjs.Rectangle(-346,-242.8,699,543.3), new cjs.Rectangle(-346,-246.3,699,546.8), new cjs.Rectangle(-346,-250,699,550.5), new cjs.Rectangle(-346,-250.1,699,550.6), new cjs.Rectangle(-346,-250.2,699,550.7), new cjs.Rectangle(-346,-250.1,699,550.6), new cjs.Rectangle(-346,-249.8,699,550.3), new cjs.Rectangle(-346,-249.3,699,549.8), new cjs.Rectangle(-346,-248.7,699,549.2), new cjs.Rectangle(-346,-247.8,699,548.3), new cjs.Rectangle(-346,-247.1,699,547.6), new cjs.Rectangle(-346,-253,699,553.5), new cjs.Rectangle(-346,-258.9,699,559.3), new cjs.Rectangle(-346,-264.5,699,565), new cjs.Rectangle(-346,-269.9,699,570.4), new cjs.Rectangle(-346,-274.9,699,575.4), new cjs.Rectangle(-346,-279.6,699,580.1), new cjs.Rectangle(-346,-284.2,699,584.7), new cjs.Rectangle(-346,-289.4,699,589.9), new cjs.Rectangle(-346,-294.7,699,595.2), new cjs.Rectangle(-346,-295.2,699,595.7), new cjs.Rectangle(-346,-296.6,699,597.1), new cjs.Rectangle(-346,-296.8,699,597.3), new cjs.Rectangle(-346,-295.8,699,596.3), new cjs.Rectangle(-346,-293.4,699,593.8), new cjs.Rectangle(-346,-289.8,699,590.3), new cjs.Rectangle(-346,-285.1,699,585.6), new cjs.Rectangle(-346,-279.3,699,579.8), new cjs.Rectangle(-346,-272.3,699,572.8), new cjs.Rectangle(-346,-264.4,699,564.8), new cjs.Rectangle(-346,-246,716.5,546.5), new cjs.Rectangle(-346,-219.6,763.5,520.1), new cjs.Rectangle(-346,-186.5,801.1,487), new cjs.Rectangle(-346,-148.7,828.2,449.2), new cjs.Rectangle(-346,-111.8,844.7,412.3), new cjs.Rectangle(-346,-126.2,856.9,426.7), new cjs.Rectangle(-346,-139.9,858.3,440.4), new cjs.Rectangle(-346,-153,849.3,453.5), new cjs.Rectangle(-346,-110.4,699,410.9)];


(lib.animation3_17 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_67 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(67).call(this.frame_67).wait(1));

	// нос 3
	this.instance = new lib.pumpkin3_part11();
	this.instance.setTransform(-9.6,1.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(60).to({rotation:30,y:51.4,alpha:0.012},6).to({_off:true},1).wait(1));

	// нож
	this.instance_1 = new lib.knife();
	this.instance_1.setTransform(-195.6,70.8,1,1,-32.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({rotation:-19.9,x:-145.6,y:46.3},7).to({rotation:-60.4,x:-75.6,y:122.3},7).to({rotation:-105.4,x:34.4,y:134.3},7).to({rotation:-157.6,x:118.9,y:50},8).to({rotation:-191.3,x:125.4,y:-30},4).to({scaleX:1,scaleY:1,rotation:-215.9,x:101.8,y:-81.1},4).to({rotation:-239.8,x:61.3,y:-118.6},4).to({scaleX:1,scaleY:1,rotation:-294.6,x:-75.5,y:-130},4).to({rotation:-347.8,x:-143,y:-26},8).to({rotation:-384.5,x:-133.5,y:62},8).to({x:-333.5,y:69.5},6).wait(1));

	// нос 2
	this.instance_2 = new lib.pumpkin3_part4();
	this.instance_2.setTransform(-9.6,7.4);
	this.instance_2.alpha = 0.012;
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(16).to({_off:false},0).to({alpha:1},35).wait(17));

	// нос 1
	this.instance_3 = new lib.pumpkin3_part5();
	this.instance_3.setTransform(-9.6,-2.1);
	this.instance_3.alpha = 0.012;
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(16).to({_off:false},0).to({alpha:1},35).wait(17));

	// глаз1_1
	this.instance_4 = new lib.pumpkin3_part8();
	this.instance_4.setTransform(57.8,-63.1);

	this.instance_5 = new lib.pumpkin3_part9();
	this.instance_5.setTransform(55.3,-62.1);

	this.instance_6 = new lib.pumpkin3_part6();
	this.instance_6.setTransform(-82.6,-62.1);

	this.instance_7 = new lib.pumpkin3_part7();
	this.instance_7.setTransform(-81.1,-61.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4}]}).wait(68));

	// рот3
	this.instance_8 = new lib.pumpkin3_part10();
	this.instance_8.setTransform(-15,38.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(68));

	// рот2
	this.instance_9 = new lib.pumpkin3_part3();
	this.instance_9.setTransform(-15,38.9);
	this.instance_9.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(68));

	// рот1
	this.instance_10 = new lib.pumpkin3_part2();
	this.instance_10.setTransform(-15.6,35.9);
	this.instance_10.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(68));

	// тыква вырезан
	this.instance_11 = new lib.pumpkin3_part1();
	this.instance_11.setTransform(-9.5,5.6);
	this.instance_11.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(68));

	// тыква перед
	this.instance_12 = new lib.pumpkin_front_part1();
	this.instance_12.setTransform(-9.5,5.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(68));

	// тыква зад
	this.instance_13 = new lib.pumpkin_back();
	this.instance_13.setTransform(-9.5,5.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(68));

	// свеча
	this.instance_14 = new lib.candle2();
	this.instance_14.setTransform(-233.5,38.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(68));

	// тыква верх
	this.instance_15 = new lib.pumpkin_front_part2();
	this.instance_15.setTransform(-67.2,-0.8,1,1,-5);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(68));

	// стол
	this.instance_16 = new lib.table_2_img();
	this.instance_16.setTransform(-346,50.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_16).wait(68));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-346,-110.4,699,410.9);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-346,-129.5,699,430), new cjs.Rectangle(-346,-154.9,699,455.4), new cjs.Rectangle(-346,-179.7,699,480.2), new cjs.Rectangle(-346,-199.3,699,499.8), new cjs.Rectangle(-346,-218,699,518.5), new cjs.Rectangle(-346,-235.3,699,535.8), new cjs.Rectangle(-346,-251.3,699,551.8), new cjs.Rectangle(-346,-263.6,699,564.1), new cjs.Rectangle(-346,-267.9,699,568.3), new cjs.Rectangle(-346,-270.9,699,571.4), new cjs.Rectangle(-346,-267.7,699,568.2), new cjs.Rectangle(-346,-248.7,699,549.2), new cjs.Rectangle(-346,-228,699,528.5), new cjs.Rectangle(-346,-205.5,699,506), new cjs.Rectangle(-346,-181.8,699,482.3), new cjs.Rectangle(-346,-156.4,699,456.9), new cjs.Rectangle(-346,-130.1,699,430.6), rect=new cjs.Rectangle(-346,-110.4,699,410.9), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-371.1,-110.4,724.1,410.9), new cjs.Rectangle(-404.4,-110.4,757.5,410.9), new cjs.Rectangle(-437.7,-110.4,790.8,410.9), new cjs.Rectangle(-471.3,-110.4,824.3,410.9)];


(lib.animation3_15 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_86 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(86).call(this.frame_86).wait(1));

	// глаз2_3
	this.instance = new lib.pumpkin3_part13();
	this.instance.setTransform(57.8,-63.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(77).to({rotation:45,y:21.9,alpha:0.012},7).to({_off:true},1).wait(2));

	// нож
	this.instance_1 = new lib.knife();
	this.instance_1.setTransform(-275,-4.5,1,1,-33.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({rotation:-58.8,x:-66,y:92.8},7).to({x:-53,y:86.3},3).to({rotation:-80,x:43.1,y:84.3},5).to({rotation:-110,x:118.5,y:57.8},7).to({rotation:-135.9,x:191,y:21.3},6).to({rotation:-176,x:248,y:-85.7},4).to({rotation:-206,x:233.5,y:-158.2},3).to({rotation:-262.7,x:123,y:-236.2},3).to({rotation:-307.7,x:18.5,y:-207.7},4).to({x:13.5,y:-193.2},6).to({rotation:-292.7,x:7,y:-182.2},8).to({rotation:-300.9,x:-36.5,y:-160.2},9).to({rotation:-343.7,x:-123.6,y:-71.2},6).to({x:-147.6,y:-75.7},6).to({rotation:-392.1,x:-195.6,y:70.8},9).wait(1));

	// глаз2_2
	this.instance_2 = new lib.pumpkin3_part8();
	this.instance_2.setTransform(57.8,-63.1);
	this.instance_2.alpha = 0.012;
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(15).to({_off:false},0).to({alpha:1},41).wait(31));

	// глаз2_1
	this.instance_3 = new lib.pumpkin3_part9();
	this.instance_3.setTransform(55.3,-62.1);
	this.instance_3.alpha = 0.012;
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(15).to({_off:false},0).to({alpha:1},41).wait(31));

	// глаз1_1
	this.instance_4 = new lib.pumpkin3_part6();
	this.instance_4.setTransform(-82.6,-62.1);

	this.instance_5 = new lib.pumpkin3_part7();
	this.instance_5.setTransform(-81.1,-61.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4}]}).wait(87));

	// нос 3
	this.instance_6 = new lib.pumpkin3_part11();
	this.instance_6.setTransform(-9.6,1.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(87));

	// нос 2
	this.instance_7 = new lib.pumpkin3_part4();
	this.instance_7.setTransform(-9.6,7.4);
	this.instance_7.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(87));

	// нос 1
	this.instance_8 = new lib.pumpkin3_part5();
	this.instance_8.setTransform(-9.6,-2.1);
	this.instance_8.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(87));

	// рот3
	this.instance_9 = new lib.pumpkin3_part10();
	this.instance_9.setTransform(-15,38.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(87));

	// рот2
	this.instance_10 = new lib.pumpkin3_part3();
	this.instance_10.setTransform(-15,38.9);
	this.instance_10.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(87));

	// рот1
	this.instance_11 = new lib.pumpkin3_part2();
	this.instance_11.setTransform(-15.6,35.9);
	this.instance_11.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(87));

	// тыква вырезан
	this.instance_12 = new lib.pumpkin3_part1();
	this.instance_12.setTransform(-9.5,5.6);
	this.instance_12.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(87));

	// тыква перед
	this.instance_13 = new lib.pumpkin_front_part1();
	this.instance_13.setTransform(-9.5,5.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(87));

	// тыква зад
	this.instance_14 = new lib.pumpkin_back();
	this.instance_14.setTransform(-9.5,5.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(87));

	// свеча
	this.instance_15 = new lib.candle2();
	this.instance_15.setTransform(-233.5,38.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(87));

	// тыква верх
	this.instance_16 = new lib.pumpkin_front_part2();
	this.instance_16.setTransform(-67.2,-0.8,1,1,-5);

	this.timeline.addTween(cjs.Tween.get(this.instance_16).wait(87));

	// стол
	this.instance_17 = new lib.table_2_img();
	this.instance_17.setTransform(-346,50.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_17).wait(87));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-404.9,-110.4,757.9,410.9);
p.frameBounds = [rect, new cjs.Rectangle(-370.5,-110.4,723.5,410.9), rect=new cjs.Rectangle(-346,-110.4,699,410.9), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-346,-110.4,703.4,410.9), new cjs.Rectangle(-346,-111.5,722.8,412), new cjs.Rectangle(-346,-114.2,737.9,414.7), new cjs.Rectangle(-346,-142.8,733.2,443.3), new cjs.Rectangle(-346,-190.8,726.8,491.3), new cjs.Rectangle(-346,-237.5,716.1,538), new cjs.Rectangle(-346,-298,699,598.5), new cjs.Rectangle(-346,-346.6,699,647.1), new cjs.Rectangle(-346,-380.4,699,680.8), new cjs.Rectangle(-346,-372.9,699,673.4), new cjs.Rectangle(-346,-364.7,699,665.2), new cjs.Rectangle(-346,-351,699,651.5), new cjs.Rectangle(-346,-332.1,699,632.6), new cjs.Rectangle(-346,-329.6,699,630.1), new cjs.Rectangle(-346,-327.2,699,627.7), new cjs.Rectangle(-346,-324.8,699,625.3), new cjs.Rectangle(-346,-322.4,699,622.8), new cjs.Rectangle(-346,-319.9,699,620.4), new cjs.Rectangle(-346,-317.6,699,618.1), new cjs.Rectangle(-346,-318.3,699,618.8), new cjs.Rectangle(-346,-319.3,699,619.8), new cjs.Rectangle(-346,-319.9,699,620.3), new cjs.Rectangle(-346,-320.5,699,621), new cjs.Rectangle(-346,-320.8,699,621.3), new cjs.Rectangle(-346,-321.1,699,621.6), new cjs.Rectangle(-346,-321.2,699,621.7), new cjs.Rectangle(-346,-321.3,699,621.8), new cjs.Rectangle(-346,-318.1,699,618.6), new cjs.Rectangle(-346,-314.9,699,615.3), new cjs.Rectangle(-346,-311.8,699,612.3), new cjs.Rectangle(-346,-308.6,699,609.1), new cjs.Rectangle(-346,-305.4,699,605.8), new cjs.Rectangle(-346,-302.2,699,602.7), new cjs.Rectangle(-346,-298.9,699,599.3), new cjs.Rectangle(-346,-295.5,699,596), new cjs.Rectangle(-346,-292.3,699,592.8), new cjs.Rectangle(-346,-269.2,699,569.7), new cjs.Rectangle(-346,-244.4,699,544.9), new cjs.Rectangle(-346,-217.6,699,518.1), new cjs.Rectangle(-346,-189.5,699,490), new cjs.Rectangle(-346,-159.7,699,460.2), new cjs.Rectangle(-346,-129.2,699,429.7), new cjs.Rectangle(-346,-129.8,699,430.3), new cjs.Rectangle(-346,-130.5,699,431), new cjs.Rectangle(-346,-131.3,699,431.8), new cjs.Rectangle(-346,-132,699,432.5), new cjs.Rectangle(-346,-132.8,699,433.3), new cjs.Rectangle(-346,-133.7,699,434.2), rect=new cjs.Rectangle(-346,-110.4,699,410.9), rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation3_13 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_90 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(90).call(this.frame_90).wait(1));

	// глаз1_3
	this.instance = new lib.pumpkin3_part12();
	this.instance.setTransform(-83.6,-63.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(79).to({rotation:-30,y:2.4,alpha:0.012},8).to({_off:true},1).wait(3));

	// нож
	this.instance_1 = new lib.knife();
	this.instance_1.setTransform(-249,13.5,1,1,-29);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({rotation:-11,x:-276.5,y:-65},6).to({x:-271},3).to({rotation:-19.5,x:-256.5,y:-31.5},3).to({rotation:-38.2,x:-226.5,y:18},3).to({rotation:-57,x:-156.5,y:50},7).to({rotation:-82.2,x:-80.5,y:83},8).to({rotation:-104.9,x:-8.5,y:89},7).to({rotation:-139.1,x:56.5,y:48},3).to({rotation:-192.9,x:92,y:-67},5).to({rotation:-211.6,x:48,y:-116},5).to({rotation:-251.9,x:-36,y:-177},7).to({rotation:-287.6,x:-135.5,y:-187},8).to({rotation:-297.1,x:-173,y:-195},7).to({x:-196,y:-223},7).to({rotation:-393.1,x:-275,y:-4.5},11).wait(1));

	// глаз1_2
	this.instance_2 = new lib.pumpkin3_part6();
	this.instance_2.setTransform(-82.6,-62.1);
	this.instance_2.alpha = 0.012;
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(18).to({_off:false},0).to({alpha:1},50).wait(23));

	// глаз1_1
	this.instance_3 = new lib.pumpkin3_part7();
	this.instance_3.setTransform(-81.1,-61.6);
	this.instance_3.alpha = 0.012;
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(18).to({_off:false},0).to({alpha:1},50).wait(23));

	// глаз2_3
	this.instance_4 = new lib.pumpkin3_part13();
	this.instance_4.setTransform(57.8,-63.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(91));

	// глаз2_2
	this.instance_5 = new lib.pumpkin3_part8();
	this.instance_5.setTransform(57.8,-63.1);
	this.instance_5.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(91));

	// глаз2_1
	this.instance_6 = new lib.pumpkin3_part9();
	this.instance_6.setTransform(55.3,-62.1);
	this.instance_6.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(91));

	// нос 3
	this.instance_7 = new lib.pumpkin3_part11();
	this.instance_7.setTransform(-9.6,1.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(91));

	// нос 2
	this.instance_8 = new lib.pumpkin3_part4();
	this.instance_8.setTransform(-9.6,7.4);
	this.instance_8.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(91));

	// нос 1
	this.instance_9 = new lib.pumpkin3_part5();
	this.instance_9.setTransform(-9.6,-2.1);
	this.instance_9.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(91));

	// рот3
	this.instance_10 = new lib.pumpkin3_part10();
	this.instance_10.setTransform(-15,38.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(91));

	// рот2
	this.instance_11 = new lib.pumpkin3_part3();
	this.instance_11.setTransform(-15,38.9);
	this.instance_11.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(91));

	// рот1
	this.instance_12 = new lib.pumpkin3_part2();
	this.instance_12.setTransform(-15.6,35.9);
	this.instance_12.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(91));

	// тыква вырезан
	this.instance_13 = new lib.pumpkin3_part1();
	this.instance_13.setTransform(-9.5,5.6);
	this.instance_13.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(91));

	// тыква перед
	this.instance_14 = new lib.pumpkin_front_part1();
	this.instance_14.setTransform(-9.5,5.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(91));

	// тыква зад
	this.instance_15 = new lib.pumpkin_back();
	this.instance_15.setTransform(-9.5,5.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(91));

	// свеча
	this.instance_16 = new lib.candle2();
	this.instance_16.setTransform(-233.5,38.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_16).wait(91));

	// тыква верх
	this.instance_17 = new lib.pumpkin_front_part2();
	this.instance_17.setTransform(-67.2,-0.8,1,1,-5);

	this.timeline.addTween(cjs.Tween.get(this.instance_17).wait(91));

	// стол
	this.instance_18 = new lib.table_2_img();
	this.instance_18.setTransform(-346,50.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_18).wait(91));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-383,-110.4,736,410.9);
p.frameBounds = [rect, new cjs.Rectangle(-390.2,-110.4,743.2,410.9), new cjs.Rectangle(-396.8,-110.4,749.9,410.9), new cjs.Rectangle(-403.3,-110.4,756.3,410.9), new cjs.Rectangle(-409.4,-110.4,762.4,410.9), new cjs.Rectangle(-415,-110.4,768.1,410.9), new cjs.Rectangle(-420.4,-110.5,773.4,411), new cjs.Rectangle(-418.5,-110.4,771.6,410.9), new cjs.Rectangle(-416.7,-110.4,769.8,410.9), new cjs.Rectangle(-414.9,-110.5,767.9,411), new cjs.Rectangle(-409.4,-110.4,762.4,410.9), new cjs.Rectangle(-403.6,-110.4,756.7,410.9), new cjs.Rectangle(-397.4,-110.4,750.5,410.9), new cjs.Rectangle(-383.3,-110.4,736.3,410.9), new cjs.Rectangle(-367.5,-110.4,720.6,410.9), new cjs.Rectangle(-350.3,-110.4,703.3,410.9), rect=new cjs.Rectangle(-346,-110.4,699,410.9), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-346,-117.1,699,417.6), new cjs.Rectangle(-346,-135.3,699,435.8), new cjs.Rectangle(-346,-153.6,699,454.1), new cjs.Rectangle(-346,-171.5,699,472), new cjs.Rectangle(-346,-189.2,699,489.7), new cjs.Rectangle(-346,-206.7,699,507.2), new cjs.Rectangle(-346,-226,699,526.5), new cjs.Rectangle(-346,-244.5,699,545), new cjs.Rectangle(-346,-261.9,699,562.3), new cjs.Rectangle(-346,-278,699,578.5), new cjs.Rectangle(-346,-292.9,699,593.4), new cjs.Rectangle(-346,-306.4,699,606.9), new cjs.Rectangle(-346,-318.6,699,619.1), new cjs.Rectangle(-346,-321.4,699,621.9), new cjs.Rectangle(-346,-323.5,699,624), new cjs.Rectangle(-346,-324.7,699,625.2), new cjs.Rectangle(-346,-325,699,625.5), new cjs.Rectangle(-346,-327.1,699,627.6), new cjs.Rectangle(-346,-328.5,699,629), new cjs.Rectangle(-346,-329.1,699,629.6), new cjs.Rectangle(-346,-328.9,699,629.3), new cjs.Rectangle(-346,-329.3,699,629.8), new cjs.Rectangle(-346,-329.6,699,630.1), new cjs.Rectangle(-346,-330,699,630.5), new cjs.Rectangle(-346,-330.1,699,630.6), new cjs.Rectangle(-346,-330.3,699,630.8), new cjs.Rectangle(-346,-330.6,699,631.1), new cjs.Rectangle(-346,-330.7,699,631.2), new cjs.Rectangle(-346,-334.6,699,635.1), new cjs.Rectangle(-346,-338.6,699,639.1), new cjs.Rectangle(-346,-342.6,699,643.1), new cjs.Rectangle(-346,-346.6,699,647.1), new cjs.Rectangle(-346,-350.6,699,651.1), new cjs.Rectangle(-346,-354.6,699,655.1), new cjs.Rectangle(-346,-358.7,699,659.2), new cjs.Rectangle(-346,-329.6,699,630.1), new cjs.Rectangle(-346,-297.8,699,598.3), new cjs.Rectangle(-346,-263.3,699,563.8), new cjs.Rectangle(-359.4,-226.9,712.4,527.4), new cjs.Rectangle(-372.8,-188.2,725.8,488.7), new cjs.Rectangle(-382.9,-148,736,448.5), new cjs.Rectangle(-389.7,-110.4,742.7,410.9), new cjs.Rectangle(-397.5,-110.4,750.6,410.9), new cjs.Rectangle(-403.2,-110.4,756.2,410.9), new cjs.Rectangle(-405.5,-110.4,758.5,410.9), new cjs.Rectangle(-404.9,-110.4,757.9,410.9)];


(lib.animation3_11 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// нож
	this.instance = new lib.knife();
	this.instance.setTransform(153,120.5,1,1,-20.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:-29,x:-249,y:13.5},9).wait(1));

	// тыква перед
	this.instance_1 = new lib.pumpkin_front_part1();
	this.instance_1.setTransform(-9.5,5.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(10));

	// тыква зад
	this.instance_2 = new lib.pumpkin_back();
	this.instance_2.setTransform(-9.5,5.6);
	this.instance_2.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(10));

	// свеча
	this.instance_3 = new lib.candle2();
	this.instance_3.setTransform(-233.5,38.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(10));

	// тыква верх
	this.instance_4 = new lib.pumpkin_front_part2();
	this.instance_4.setTransform(-67.2,-0.8,1,1,-5);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(10));

	// стол
	this.instance_5 = new lib.table_2_img();
	this.instance_5.setTransform(-346,50.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-346,-110.4,699,410.9);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-383,-110.4,736,410.9)];


(lib.animation3_8 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_159 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(159).call(this.frame_159).wait(1));

	// сок
	this.instance = new lib.mak3();
	this.instance.setTransform(-6.5,-78.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(76).to({alpha:0.012},10).to({_off:true},1).wait(73));

	// тыква перед
	this.instance_1 = new lib.pumpkin_front_part1();
	this.instance_1.setTransform(-9.5,5.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(160));

	// ложка
	this.instance_2 = new lib.spoon();
	this.instance_2.setTransform(-161.5,-194.5,1,1,8.5);

	this.instance_3 = new lib.spoon2();
	this.instance_3.setTransform(-79.5,-34.5,1,1,38.5);
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({_off:true,rotation:38.5,x:-79.5,y:-34.5},12).wait(14).to({_off:false,rotation:14,x:39.5,y:-257.5},7).to({rotation:-1,x:-157.5,y:-197.5},7).to({_off:true,rotation:38.5,x:-79.5,y:-34.5},11).wait(12).to({_off:false,rotation:14,x:8.5,y:-257.5},7).to({rotation:-1,x:-157.5,y:-197.5},6).to({_off:true,rotation:38.5,x:-79.5,y:-34.5},11).wait(12).to({_off:false,rotation:14,x:36.5,y:-280.5},7).to({rotation:-1,x:-157.5,y:-197.5},6).to({_off:true,rotation:38.5,x:-79.5,y:-34.5},11).wait(12).to({_off:false,rotation:14,x:80.5,y:-270.5},7).to({rotation:-16,x:-143.5,y:-231.5},9).to({rotation:-31,x:-315.5,y:-170.5,alpha:0.012},7).to({_off:true},1).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({_off:false},12).to({rotation:2.5,x:-21.5,y:-267.5},14).to({_off:true,rotation:14,x:39.5,y:-257.5},7).wait(7).to({_off:false,rotation:38.5,x:-79.5,y:-34.5},11).to({rotation:2.5,x:-21.5,y:-267.5},12).to({_off:true,rotation:14,x:8.5,y:-257.5},7).wait(6).to({_off:false,rotation:38.5,x:-79.5,y:-34.5},11).to({rotation:2.5,x:-21.5,y:-267.5},12).to({_off:true,rotation:14,x:36.5,y:-280.5},7).wait(6).to({_off:false,rotation:38.5,x:-79.5,y:-34.5},11).to({rotation:2.5,x:-21.5,y:-267.5},12).to({_off:true,rotation:14,x:80.5,y:-270.5},7).wait(18));

	// Слой 7
	this.instance_4 = new lib.mak2();
	this.instance_4.setTransform(190.5,-178.5,1.154,0.698);
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(142).to({_off:false},0).wait(9).to({x:358.5,y:-145.5,alpha:0.012},7).to({_off:true},1).wait(1));

	// Слой 6
	this.instance_5 = new lib.mak2();
	this.instance_5.setTransform(145.5,-204.5,1.154,0.698);
	this.instance_5._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(106).to({_off:false},0).wait(45).to({x:313.5,y:-171.5,alpha:0.012},7).to({_off:true},1).wait(1));

	// Слой 5
	this.instance_6 = new lib.mak2();
	this.instance_6.setTransform(102.5,-160.5,1.154,0.698);
	this.instance_6._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(70).to({_off:false},0).wait(81).to({x:270.5,y:-127.5,alpha:0.012},7).to({_off:true},1).wait(1));

	// Слой 4
	this.instance_7 = new lib.mak2();
	this.instance_7.setTransform(145.5,-170.5,1.154,0.698);
	this.instance_7._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(33).to({_off:false},0).wait(118).to({x:313.5,y:-137.5,alpha:0.012},7).to({_off:true},1).wait(1));

	// Слой 2
	this.instance_8 = new lib.plate();
	this.instance_8.setTransform(365.5,-61.5);
	this.instance_8.alpha = 0.012;
	this.instance_8._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(12).to({_off:false},0).to({x:143.5,y:-177.4,alpha:1},14).wait(125).to({x:311.5,y:-144.4,alpha:0.012},7).to({_off:true},1).wait(1));

	// тыква зад
	this.instance_9 = new lib.pumpkin_back();
	this.instance_9.setTransform(-9.5,5.6);
	this.instance_9.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(160));

	// свеча
	this.instance_10 = new lib.candle2();
	this.instance_10.setTransform(-233.5,38.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(160));

	// нож
	this.instance_11 = new lib.knife();
	this.instance_11.setTransform(153,120.5,1,1,-20.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(160));

	// тыква верх
	this.instance_12 = new lib.pumpkin_front_part2();
	this.instance_12.setTransform(-67.2,-0.8,1,1,-5);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(160));

	// стол
	this.instance_13 = new lib.table_2_img();
	this.instance_13.setTransform(-346,50.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(160));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-346,-284.2,699,584.7);
p.frameBounds = [rect, new cjs.Rectangle(-346,-275.7,699,576.2), new cjs.Rectangle(-346,-267.2,699,567.7), new cjs.Rectangle(-346,-258.4,699,558.9), new cjs.Rectangle(-346,-249.5,699,550), new cjs.Rectangle(-346,-240.4,699,540.9), new cjs.Rectangle(-346,-231,699,531.5), new cjs.Rectangle(-346,-221.5,699,522), new cjs.Rectangle(-346,-211.7,699,512.2), new cjs.Rectangle(-346,-201.6,699,502.1), new cjs.Rectangle(-346,-191.4,699,491.9), new cjs.Rectangle(-346,-180.9,699,481.4), new cjs.Rectangle(-346,-170.2,823.5,470.7), new cjs.Rectangle(-346,-183.8,807.7,484.3), new cjs.Rectangle(-346,-197.7,791.8,498.2), new cjs.Rectangle(-346,-211.2,776,511.7), new cjs.Rectangle(-346,-224.2,760.1,524.7), new cjs.Rectangle(-346,-237.3,744.2,537.8), new cjs.Rectangle(-346,-250.1,728.4,550.6), new cjs.Rectangle(-346,-262.7,712.5,563.2), new cjs.Rectangle(-346,-274.7,699,575.2), new cjs.Rectangle(-346,-286.9,699,587.3), new cjs.Rectangle(-346,-298.8,699,599.3), new cjs.Rectangle(-346,-310.5,699,611), new cjs.Rectangle(-346,-321.8,699,622.3), new cjs.Rectangle(-346,-333.2,699,633.7), new cjs.Rectangle(-346,-344.7,699,645.2), new cjs.Rectangle(-346,-346.4,699,646.9), new cjs.Rectangle(-346,-348.6,699,649.1), new cjs.Rectangle(-346,-350.4,699,650.8), new cjs.Rectangle(-346,-352.5,699,653), new cjs.Rectangle(-346,-354.1,699,654.6), new cjs.Rectangle(-346,-356,699,656.5), new cjs.Rectangle(-346,-357.9,699,658.3), new cjs.Rectangle(-346,-345.1,699,645.6), new cjs.Rectangle(-346,-332.1,699,632.6), new cjs.Rectangle(-346,-319.5,699,620), new cjs.Rectangle(-346,-306.2,699,606.7), new cjs.Rectangle(-346,-293.3,699,593.8), new cjs.Rectangle(-346,-279.9,699,580.3), new cjs.Rectangle(-346,-271.2,699,571.7), new cjs.Rectangle(-346,-259.8,699,560.3), new cjs.Rectangle(-346,-252.4,699,552.9), new cjs.Rectangle(-346,-245.2,699,545.7), rect=new cjs.Rectangle(-346,-240.4,699,540.9), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-346,-248.1,699,548.6), new cjs.Rectangle(-346,-262.7,699,563.2), new cjs.Rectangle(-346,-277,699,577.5), new cjs.Rectangle(-346,-291,699,591.5), new cjs.Rectangle(-346,-304.7,699,605.2), new cjs.Rectangle(-346,-318.2,699,618.7), new cjs.Rectangle(-346,-331.4,699,631.9), new cjs.Rectangle(-346,-344.7,699,645.2), new cjs.Rectangle(-346,-346.4,699,646.9), new cjs.Rectangle(-346,-348.6,699,649.1), new cjs.Rectangle(-346,-350.4,699,650.8), new cjs.Rectangle(-346,-352.5,699,653), new cjs.Rectangle(-346,-354.1,699,654.6), new cjs.Rectangle(-346,-356,699,656.5), new cjs.Rectangle(-346,-357.9,699,658.3), new cjs.Rectangle(-346,-343.1,699,643.6), new cjs.Rectangle(-346,-328.2,699,628.7), new cjs.Rectangle(-346,-313.1,699,613.6), new cjs.Rectangle(-346,-297.8,699,598.3), new cjs.Rectangle(-346,-282.4,699,582.8), new cjs.Rectangle(-346,-271.2,699,571.7), new cjs.Rectangle(-346,-259.8,699,560.3), new cjs.Rectangle(-346,-252.4,699,552.9), new cjs.Rectangle(-346,-245.2,699,545.7), rect=new cjs.Rectangle(-346,-240.4,699,540.9), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-346,-248.1,699,548.6), new cjs.Rectangle(-346,-262.7,699,563.2), new cjs.Rectangle(-346,-277,699,577.5), new cjs.Rectangle(-346,-291,699,591.5), new cjs.Rectangle(-346,-304.7,699,605.2), new cjs.Rectangle(-346,-318.2,699,618.7), new cjs.Rectangle(-346,-331.4,699,631.9), new cjs.Rectangle(-346,-344.7,699,645.2), new cjs.Rectangle(-346,-349.7,699,650.2), new cjs.Rectangle(-346,-355.2,699,655.7), new cjs.Rectangle(-346,-360.2,699,660.7), new cjs.Rectangle(-346,-365.6,699,666.1), new cjs.Rectangle(-346,-370.5,699,671), new cjs.Rectangle(-346,-375.7,699,676.2), new cjs.Rectangle(-346,-380.9,699,681.3), new cjs.Rectangle(-346,-362.2,699,662.7), new cjs.Rectangle(-346,-343.5,699,644), new cjs.Rectangle(-346,-324.6,699,625.1), new cjs.Rectangle(-346,-305.4,699,605.9), new cjs.Rectangle(-346,-286.2,699,586.7), new cjs.Rectangle(-346,-271.2,699,571.7), new cjs.Rectangle(-346,-259.8,699,560.3), new cjs.Rectangle(-346,-252.4,699,552.9), new cjs.Rectangle(-346,-245.2,699,545.7), rect=new cjs.Rectangle(-346,-240.4,699,540.9), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-346,-248.1,699,548.6), new cjs.Rectangle(-346,-262.7,699,563.2), new cjs.Rectangle(-346,-277,699,577.5), new cjs.Rectangle(-346,-291,699,591.5), new cjs.Rectangle(-346,-304.7,699,605.2), new cjs.Rectangle(-346,-318.2,699,618.7), new cjs.Rectangle(-346,-331.4,699,631.9), new cjs.Rectangle(-346,-344.7,699,645.2), new cjs.Rectangle(-346,-348.3,699,648.8), new cjs.Rectangle(-346,-352.3,699,652.8), new cjs.Rectangle(-346,-356,699,656.5), new cjs.Rectangle(-346,-359.9,699,660.3), new cjs.Rectangle(-346,-363.4,699,663.8), new cjs.Rectangle(-346,-367.1,699,667.6), new cjs.Rectangle(-346,-370.9,699,671.3), new cjs.Rectangle(-346,-359.8,699,660.3), new cjs.Rectangle(-346,-348.9,699,649.4), new cjs.Rectangle(-346,-337.7,699,638.2), new cjs.Rectangle(-346,-325.9,699,626.3), new cjs.Rectangle(-346,-326,699,626.5), new cjs.Rectangle(-346,-328.6,699,629.1), new cjs.Rectangle(-346,-331.3,699,631.8), new cjs.Rectangle(-346,-333.5,699,634), new cjs.Rectangle(-346,-335.5,699,636), new cjs.Rectangle(-346,-330.3,699,630.8), new cjs.Rectangle(-346,-325.4,699,625.8), new cjs.Rectangle(-362.6,-320,715.6,620.5), new cjs.Rectangle(-387.7,-314.7,740.8,615.2), new cjs.Rectangle(-412.6,-309,788.2,609.5), new cjs.Rectangle(-437.3,-303.3,836.9,603.8), new cjs.Rectangle(-462,-297.7,885.5,598.2), new cjs.Rectangle(-346,-110.4,699,410.9)];


(lib.animation3_7 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// ложка
	this.instance = new lib.spoon();
	this.instance.setTransform(-193.5,113.4,1,1,-15);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:8.5,x:-161.5,y:-194.5},9).wait(1));

	// сок
	this.instance_1 = new lib.mak3();
	this.instance_1.setTransform(-6.5,-78.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(10));

	// тыква перед
	this.instance_2 = new lib.pumpkin_front_part1();
	this.instance_2.setTransform(-9.5,5.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(10));

	// тыква зад
	this.instance_3 = new lib.pumpkin_back();
	this.instance_3.setTransform(-9.5,5.6);
	this.instance_3.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(10));

	// свеча
	this.instance_4 = new lib.candle2();
	this.instance_4.setTransform(-233.5,38.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(10));

	// нож
	this.instance_5 = new lib.knife();
	this.instance_5.setTransform(153,120.5,1,1,-20.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(10));

	// тыква верх
	this.instance_6 = new lib.pumpkin_front_part2();
	this.instance_6.setTransform(-67.2,-0.8,1,1,-5);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(10));

	// стол
	this.instance_7 = new lib.table_2_img();
	this.instance_7.setTransform(-346,50.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-346,-110.4,699,410.9);
p.frameBounds = [rect, rect, rect, rect, rect, new cjs.Rectangle(-346,-133,699,433.5), new cjs.Rectangle(-346,-164.5,699,465), new cjs.Rectangle(-346,-204.6,699,505.1), new cjs.Rectangle(-346,-244.3,699,544.8), new cjs.Rectangle(-346,-284.2,699,584.7)];


(lib.animation3_5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_119 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(119).call(this.frame_119).wait(1));

	// тыква верх
	this.instance = new lib.pumpkin_front_part2();
	this.instance.setTransform(-10.2,-162.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(91).to({rotation:-20,x:-70.2,y:-219.7},12).to({_off:true},1).wait(16));

	// нож
	this.instance_1 = new lib.knife();
	this.instance_1.setTransform(-289.5,-13.5,1,1,-48.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({rotation:-40.8,x:-228.5,y:-31.5},6).to({x:-145.6,y:-51.5},7).to({y:-34.5},8).to({rotation:-55.8,x:-79.6,y:-61.5},9).to({x:-60,y:-26.5},10).to({rotation:-85.8,x:6,y:-41.5},11).to({rotation:-95.3,x:46,y:-6.5},10).to({rotation:-110.3,x:83,y:-42.5},9).to({x:149,y:-9.5},8).to({x:184,y:-3.5},13).to({rotation:-20.3,x:153,y:120.5},14).to({rotation:-20.3},1).wait(14));

	// Слой 2
	this.instance_2 = new lib.mak3();
	this.instance_2.setTransform(-6.5,-104.5);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(45).to({_off:false},0).to({y:-78.5},29).wait(46));

	// ложка
	this.instance_3 = new lib.spoon();
	this.instance_3.setTransform(-193.5,113.4,1,1,-15);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(120));

	// тыква перед
	this.instance_4 = new lib.pumpkin_front_part1();
	this.instance_4.setTransform(-9.5,5.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(120));

	// тыква зад
	this.instance_5 = new lib.pumpkin_back();
	this.instance_5.setTransform(-9.5,5.6);
	this.instance_5.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(120));

	// свеча
	this.instance_6 = new lib.candle2();
	this.instance_6.setTransform(-233.5,38.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(120));

	// тыква верх
	this.instance_7 = new lib.pumpkin_front_part2();
	this.instance_7.setTransform(-70.2,-219.7,1,1,-20);
	this.instance_7._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(104).to({_off:false},0).to({rotation:-5,x:-67.2,y:-0.8},15).wait(1));

	// стол
	this.instance_8 = new lib.table_2_img();
	this.instance_8.setTransform(-346,50.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(120));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-398.1,-238.2,751.1,538.7);
p.frameBounds = [rect, new cjs.Rectangle(-390,-238.2,743,538.7), new cjs.Rectangle(-381.8,-238.2,734.9,538.7), new cjs.Rectangle(-373.6,-238.2,726.7,538.7), new cjs.Rectangle(-365.3,-238.2,718.4,538.7), new cjs.Rectangle(-356.9,-238.2,710,538.7), new cjs.Rectangle(-348.8,-238.2,701.9,538.7), rect=new cjs.Rectangle(-346,-238.2,699,538.7), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-346,-246.8,699,547.3), new cjs.Rectangle(-346,-255.9,699,556.4), new cjs.Rectangle(-346,-264.4,699,564.8), new cjs.Rectangle(-346,-273.3,699,573.8), new cjs.Rectangle(-346,-282.1,699,582.6), new cjs.Rectangle(-346,-290.3,699,590.8), new cjs.Rectangle(-346,-299,699,599.5), new cjs.Rectangle(-346,-307.5,699,608), new cjs.Rectangle(-346,-315.5,699,616), new cjs.Rectangle(-346,-323.9,699,624.3), new cjs.Rectangle(-346,-332.2,699,632.7), rect=new cjs.Rectangle(-346,-340.4,699,640.8), rect, new cjs.Rectangle(-346,-323.4,699,623.8), new cjs.Rectangle(-346,-306.8,699,607.3), new cjs.Rectangle(-346,-290.2,699,590.7), new cjs.Rectangle(-346,-273.6,699,574.1), new cjs.Rectangle(-346,-256.8,699,557.3), new cjs.Rectangle(-346,-240.1,699,540.6), new cjs.Rectangle(-346,-223.4,699,523.9), new cjs.Rectangle(-346,-206.6,699,507.1), new cjs.Rectangle(-346,-189.7,699,490.2), new cjs.Rectangle(-346,-172.9,699,473.4), new cjs.Rectangle(-346,-156,699,456.5), new cjs.Rectangle(-346,-139.2,699,439.7), new cjs.Rectangle(-346,-122.2,699,422.7), rect=new cjs.Rectangle(-346,-110.4,699,410.9), rect];


(lib.animation3_3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// нож
	this.instance = new lib.knife();
	this.instance.setTransform(123.5,132.4,1,1,-9.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:-48.5,x:-289.5,y:-13.5},9).wait(1));

	// ложка
	this.instance_1 = new lib.spoon();
	this.instance_1.setTransform(-193.5,113.4,1,1,-15);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(10));

	// тыква перед
	this.instance_2 = new lib.pumpkin_front_part1();
	this.instance_2.setTransform(-9.5,5.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(10));

	// тыква верх
	this.instance_3 = new lib.pumpkin_front_part2();
	this.instance_3.setTransform(-10.2,-162.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(10));

	// тыква зад
	this.instance_4 = new lib.pumpkin_back();
	this.instance_4.setTransform(-9.5,5.6);
	this.instance_4.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(10));

	// свеча
	this.instance_5 = new lib.candle2();
	this.instance_5.setTransform(-233.5,38.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(10));

	// стол
	this.instance_6 = new lib.table_2_img();
	this.instance_6.setTransform(-346,50.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-346,-238.2,699,538.7);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-358.8,-238.2,711.8,538.7), new cjs.Rectangle(-398.1,-238.2,751.1,538.7)];


(lib.animation3_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 3
	this.instance = new lib.pum0();
	this.instance.setTransform(-128.5,-63.1,0.765,0.765);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 4
	this.instance_1 = new lib.table_1_img();
	this.instance_1.setTransform(-339.5,14.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 2
	this.instance_2 = new lib.harley_0_mc();
	this.instance_2.setTransform(223,23.4,1,1,0,0,0,0,-52.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 6
	this.instance_3 = new lib.room_deco1_img();
	this.instance_3.setTransform(-398.5,-299.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 1
	this.instance_4 = new lib.background_1_img();
	this.instance_4.setTransform(-600,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,600.5);
p.frameBounds = [rect];


(lib.animation2_25 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// тыква верх
	this.instance = new lib.pumpkin_front_part2();
	this.instance.setTransform(-67.2,-212.8,1,1,-5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:0,x:-10.1,y:-163.8},9).wait(1));

	// тыква вырезанная
	this.instance_1 = new lib.pumpkin2_part2();
	this.instance_1.setTransform(-8,56);

	this.instance_2 = new lib.pumpkin2_part5();
	this.instance_2.setTransform(-9.1,6.9);

	this.instance_3 = new lib.pumpkin2_part6();
	this.instance_3.setTransform(-83.6,-46.6);

	this.instance_4 = new lib.pumpkin2_part8();
	this.instance_4.setTransform(64.3,-46.6);

	this.instance_5 = new lib.pumpkin2_part1();
	this.instance_5.setTransform(-9.5,5.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1}]}).wait(10));

	// Слой 2
	this.instance_6 = new lib.l1();
	this.instance_6.setTransform(-12.5,4.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(10));

	// свет в тыкве
	this.instance_7 = new lib.pumpkin_light1();
	this.instance_7.setTransform(-9.2,5.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(10));

	// свеча
	this.instance_8 = new lib.candle2_1();
	this.instance_8.setTransform(-8.5,66.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(10));

	// тыква зад
	this.instance_9 = new lib.pumpkin_back();
	this.instance_9.setTransform(-9.5,5.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(10));

	// стол
	this.instance_10 = new lib.table_2_img();
	this.instance_10.setTransform(-346,50.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-346,-300.6,699,601.1);
p.frameBounds = [rect, new cjs.Rectangle(-346,-293.5,699,594), new cjs.Rectangle(-346,-286.8,699,587.3), new cjs.Rectangle(-346,-280.2,699,580.7), new cjs.Rectangle(-346,-273.4,699,573.9), new cjs.Rectangle(-346,-266.3,699,566.8), new cjs.Rectangle(-346,-259.6,699,560.1), new cjs.Rectangle(-346,-252.8,699,553.3), new cjs.Rectangle(-346,-246.1,699,546.6), new cjs.Rectangle(-346,-239.3,699,539.8)];


(lib.animation2_23 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// тыква вырезанная
	this.instance = new lib.pumpkin2_part2();
	this.instance.setTransform(-8,56);

	this.instance_1 = new lib.pumpkin2_part5();
	this.instance_1.setTransform(-9.1,6.9);

	this.instance_2 = new lib.pumpkin2_part6();
	this.instance_2.setTransform(-83.6,-46.6);

	this.instance_3 = new lib.pumpkin2_part8();
	this.instance_3.setTransform(64.3,-46.6);

	this.instance_4 = new lib.pumpkin2_part1();
	this.instance_4.setTransform(-9.5,5.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(10));

	// Слой 2
	this.instance_5 = new lib.l1();
	this.instance_5.setTransform(-12.5,4.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(10));

	// свет в тыкве
	this.instance_6 = new lib.pumpkin_light1();
	this.instance_6.setTransform(-9.2,5.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(10));

	// свеча
	this.instance_7 = new lib.candle2_1();
	this.instance_7.setTransform(-8.5,66.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(10));

	// тыква зад
	this.instance_8 = new lib.pumpkin_back();
	this.instance_8.setTransform(-9.5,5.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(10));

	// тыква верх
	this.instance_9 = new lib.pumpkin_front_part2();
	this.instance_9.setTransform(-67.2,-0.8,1,1,-5);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).to({y:-212.8},9).wait(1));

	// стол
	this.instance_10 = new lib.table_2_img();
	this.instance_10.setTransform(-346,50.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-346,-110.4,699,410.9);
p.frameBounds = [rect, new cjs.Rectangle(-346,-111.7,699,412.2), new cjs.Rectangle(-346,-135.3,699,435.8), new cjs.Rectangle(-346,-158.8,699,459.3), new cjs.Rectangle(-346,-182.4,699,482.9), new cjs.Rectangle(-346,-206,699,506.5), new cjs.Rectangle(-346,-229.5,699,530), new cjs.Rectangle(-346,-253.1,699,553.6), new cjs.Rectangle(-346,-276.6,699,577.1), new cjs.Rectangle(-346,-300.6,699,601.1)];


(lib.animation2_21 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_72 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(72).call(this.frame_72).wait(1));

	// тыква вырезанная
	this.instance = new lib.pumpkin2_part2();
	this.instance.setTransform(-8,56);

	this.instance_1 = new lib.pumpkin2_part5();
	this.instance_1.setTransform(-9.1,6.9);

	this.instance_2 = new lib.pumpkin2_part6();
	this.instance_2.setTransform(-83.6,-46.6);

	this.instance_3 = new lib.pumpkin2_part8();
	this.instance_3.setTransform(64.3,-46.6);

	this.instance_4 = new lib.pumpkin2_part1();
	this.instance_4.setTransform(-9.5,5.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(73));

	// свеча
	this.instance_5 = new lib.lighter();
	this.instance_5.setTransform(411.5,-139.5);
	this.instance_5.alpha = 0.012;
	this.instance_5._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(8).to({_off:false},0).to({rotation:-60,x:77.5,y:-255.5,alpha:1},22).wait(15).to({rotation:0,x:411.5,y:-139.5,alpha:0.012},11).to({_off:true},1).wait(16));

	// Слой 2
	this.instance_6 = new lib.l1();
	this.instance_6.setTransform(-12.5,4.6);
	this.instance_6._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(61).to({_off:false},0).wait(12));

	// свет в тыкве
	this.instance_7 = new lib.pumpkin_light1();
	this.instance_7.setTransform(-9.2,5.8);
	this.instance_7.alpha = 0.012;
	this.instance_7._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(53).to({_off:false},0).to({alpha:1},8).wait(12));

	// свеча
	this.instance_8 = new lib.candle2();
	this.instance_8.setTransform(-233.5,38.5);

	this.instance_9 = new lib.candle2_1();
	this.instance_9.setTransform(-18.5,-183.5);
	this.instance_9._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_8).to({x:-222.5,y:-199.5},8).to({_off:true,x:-18.5,y:-183.5},22).wait(43));
	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(8).to({_off:false},22).wait(15).to({x:-8.5,y:66.5},12).wait(16));

	// тыква зад
	this.instance_10 = new lib.pumpkin_back();
	this.instance_10.setTransform(-9.5,5.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(73));

	// тыква верх
	this.instance_11 = new lib.pumpkin_front_part2();
	this.instance_11.setTransform(-67.2,-0.8,1,1,-5);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(73));

	// стол
	this.instance_12 = new lib.table_2_img();
	this.instance_12.setTransform(-346,50.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(73));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-346,-110.4,699,410.9);
p.frameBounds = [rect, rect, rect, new cjs.Rectangle(-346,-119.8,699,420.3), new cjs.Rectangle(-346,-149.6,699,450.1), new cjs.Rectangle(-346,-179.3,699,479.8), new cjs.Rectangle(-346,-209.1,699,509.6), new cjs.Rectangle(-346,-238.8,699,539.3), new cjs.Rectangle(-346,-268.6,857.5,569.1), new cjs.Rectangle(-346,-267.8,845.3,568.3), new cjs.Rectangle(-346,-267.1,833.2,567.6), new cjs.Rectangle(-346,-266.4,820.8,566.8), new cjs.Rectangle(-346,-265.7,808.1,566.2), new cjs.Rectangle(-346,-266.7,795.3,567.2), new cjs.Rectangle(-346,-269.7,782,570.2), new cjs.Rectangle(-346,-275.6,768.6,576.1), new cjs.Rectangle(-346,-284.1,755,584.6), new cjs.Rectangle(-346,-292.5,741,593), new cjs.Rectangle(-346,-300.6,726.7,601.1), new cjs.Rectangle(-346,-308.2,712.1,608.7), new cjs.Rectangle(-346,-315.9,699,616.3), new cjs.Rectangle(-346,-323.2,699,623.7), new cjs.Rectangle(-346,-330.3,699,630.8), new cjs.Rectangle(-346,-337.1,699,637.6), new cjs.Rectangle(-346,-343.7,699,644.2), new cjs.Rectangle(-346,-349.9,699,650.4), new cjs.Rectangle(-346,-355.9,699,656.4), new cjs.Rectangle(-346,-361.6,699,662.1), new cjs.Rectangle(-346,-367.1,699,667.6), new cjs.Rectangle(-346,-372.2,699,672.7), rect=new cjs.Rectangle(-346,-377.3,699,677.8), rect, rect=new cjs.Rectangle(-346,-377.1,699,677.6), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-346,-377.3,699,677.8), new cjs.Rectangle(-346,-367.1,699,667.6), new cjs.Rectangle(-346,-355.9,699,656.4), new cjs.Rectangle(-346,-343.7,699,644.2), new cjs.Rectangle(-346,-330.3,699,630.8), new cjs.Rectangle(-346,-315.8,699,616.3), new cjs.Rectangle(-346,-300.6,726.7,601.1), new cjs.Rectangle(-346,-284.1,755,584.6), new cjs.Rectangle(-346,-269.7,782.1,570.2), new cjs.Rectangle(-346,-263.3,808.2,563.8), new cjs.Rectangle(-346,-256,833.2,556.5), new cjs.Rectangle(-346,-247.8,857.5,548.3), rect=new cjs.Rectangle(-346,-110.4,699,410.9), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation2_19 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_241 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(241).call(this.frame_241).wait(1));

	// рот 3
	this.instance = new lib.pumpkin2_part11();
	this.instance.setTransform(-8,51.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(227).to({rotation:10,x:-5,y:154.5,alpha:0.012},8).to({_off:true},1).wait(6));

	// Слой 2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	var mask_graphics_0 = new cjs.Graphics().p("EhOFAmsMAAAhCyIU8IiMAl0AFbICqExIFjhaID1E7IEYi+IFDC0IBzknIEHBaIAlAPIC+lFIZSkwMAoCgT3IBNCbMAAABK8g");
	var mask_graphics_118 = new cjs.Graphics().p("AqHYSIlXB6Iixj3In3C3I/DkdI08oiMAAAgo8MCcLAAAIAAeWIhNAAMgoCAT4IzRDnInvinIirEMIkpiyIiVEmIjDj4Ij9EJg");

	this.timeline.addTween(cjs.Tween.get(mask).to({graphics:mask_graphics_0,x:17.8,y:128.1}).wait(91).to({graphics:null,x:0,y:0}).wait(27).to({graphics:mask_graphics_118,x:17.8,y:-129.9}).wait(124));

	// нож
	this.instance_1 = new lib.knife();
	this.instance_1.setTransform(-293.6,117.2,1,1,-33.3);

	this.instance_1.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({rotation:-44.3,x:-248.6,y:142.2},4).to({x:-213.4,y:119.2},3).to({x:-199.4,y:123.2},4).to({rotation:-24.1,x:-207.9,y:87.6},3).to({x:-189.2,y:102.6},3).to({rotation:-59.3,x:-145.6,y:147.2},3).to({rotation:-94,x:-57.5,y:159.2},5).to({rotation:-64,x:-101.4,y:140.4},2).to({x:-82.4,y:179.4},6).to({rotation:-100,x:-15.6,y:205.5},2).to({x:14.8,y:190.5},6).to({rotation:-63.7,x:-60.2,y:176.5},3).to({x:-28.1,y:196.5},6).to({rotation:-93.7,x:38.5,y:203.5},3).to({rotation:-138.7,x:124.4,y:138.5},6).to({rotation:-93.7,x:44.5,y:172.2},4).to({rotation:-63.7,x:18.5,y:159.2},7).to({rotation:-130.6,x:140.5},4).to({x:162.5,y:127.2},7).to({rotation:-115.7,x:140.5,y:135.2},3).to({rotation:-100.7,x:138.5},5).to({x:168.5,y:187.2},2).to({rotation:0,skewX:63,skewY:-117,x:208.5,y:164.8},1).to({skewX:3,skewY:-177,x:310.5,y:38.2},6).to({skewX:-32,skewY:-212,x:195.5,y:-139.8},13).to({skewX:-77,skewY:-257,x:-110,y:-111.2},7).to({skewX:-92,skewY:-272,x:-139.5,y:-99.7},3).to({skewX:-104,skewY:-284,x:-132.5,y:-86.7},5).to({skewX:-76.3,skewY:-256.3,x:-86,y:-82.2},4).to({skewX:-64.9,skewY:-244.9,x:-45.1,y:-56.2},5).to({skewX:-94.9,skewY:-274.9,x:-98.1},3).to({x:-64.2,y:-73.7},7).to({skewX:-73.9,skewY:-253.9,x:-29.7,y:-65.2},3).to({skewX:-55.7,skewY:-235.7,x:18.8,y:-27.7},7).to({skewX:-85.7,skewY:-265.7,x:-18.3,y:-44.7},3).to({skewX:-104.1,skewY:-284.1,x:-33.3,y:-70.2},8).to({skewX:-74.1,skewY:-254.1,x:19.2,y:-67.7},4).to({x:40.2,y:-46.7},7).to({skewX:-116.1,skewY:-296.1,x:-25.3,y:-18.7},3).to({x:-9.8,y:-41.2},10).to({skewX:-81.9,skewY:-261.9,x:34.5,y:-57.1},4).to({skewX:-66.9,skewY:-246.9,x:87,y:-41.1},8).to({skewX:-108.4,skewY:-288.4,x:28,y:-38.1},3).to({x:44.5,y:-64.1},9).to({skewX:-84.6,skewY:-264.6,x:79},3).to({skewX:-57.9,skewY:-237.9,x:196,y:-83.5},10).to({x:209.5,y:-106.5},4).to({skewX:32.1,skewY:-147.9,x:304.4,y:-175.5,alpha:0.012},9).to({_off:true},1).wait(1));

	// рот 2
	this.instance_2 = new lib.pumpkin2_part2();
	this.instance_2.setTransform(-8,56);
	this.instance_2.alpha = 0.012;
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(42).to({_off:false},0).to({alpha:1},70).wait(130));

	// рот 1
	this.instance_3 = new lib.pumpkin2_part3();
	this.instance_3.setTransform(-8.1,44.5);
	this.instance_3.alpha = 0.012;
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(42).to({_off:false},0).to({alpha:1},70).wait(130));

	// глаз1_1
	this.instance_4 = new lib.pumpkin2_part5();
	this.instance_4.setTransform(-9.1,6.9);

	this.instance_5 = new lib.pumpkin2_part4();
	this.instance_5.setTransform(-9.1,-16.1);

	this.instance_6 = new lib.pumpkin2_part6();
	this.instance_6.setTransform(-83.6,-46.6);

	this.instance_7 = new lib.pumpkin2_part7();
	this.instance_7.setTransform(-80.6,-50.5);

	this.instance_8 = new lib.pumpkin2_part8();
	this.instance_8.setTransform(64.3,-46.6);

	this.instance_9 = new lib.pumpkin2_part9();
	this.instance_9.setTransform(61.8,-50.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4}]}).wait(242));

	// тыква перед
	this.instance_10 = new lib.pumpkin_front_part1();
	this.instance_10.setTransform(-9.5,5.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(242));

	// тыква вырезанная
	this.instance_11 = new lib.pumpkin2_part1();
	this.instance_11.setTransform(-9.5,5.6);
	this.instance_11.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(242));

	// тыква зад
	this.instance_12 = new lib.pumpkin_back();
	this.instance_12.setTransform(-9.5,5.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(242));

	// свеча
	this.instance_13 = new lib.candle2();
	this.instance_13.setTransform(-233.5,38.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(242));

	// тыква верх
	this.instance_14 = new lib.pumpkin_front_part2();
	this.instance_14.setTransform(-67.2,-0.8,1,1,-5);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(242));

	// стол
	this.instance_15 = new lib.table_2_img();
	this.instance_15.setTransform(-346,50.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(242));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-423.2,-110.4,776.3,410.9);
p.frameBounds = [rect, new cjs.Rectangle(-408.6,-110.4,761.7,410.9), new cjs.Rectangle(-393.9,-110.4,746.9,410.9), new cjs.Rectangle(-378.9,-110.4,731.9,410.9), new cjs.Rectangle(-363.9,-110.4,716.9,410.9), new cjs.Rectangle(-351.8,-110.4,704.9,410.9), rect=new cjs.Rectangle(-346,-110.4,699,410.9), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-346,-110.4,699,411), new cjs.Rectangle(-346,-110.4,699,413.6), rect=new cjs.Rectangle(-346,-110.4,699,410.9), rect, rect, rect, rect, new cjs.Rectangle(-346,-110.4,699,413.2), new cjs.Rectangle(-346,-110.4,699,419.7), new cjs.Rectangle(-346,-110.4,699,426.4), new cjs.Rectangle(-346,-110.4,699,447), new cjs.Rectangle(-346,-110.4,699,459.9), new cjs.Rectangle(-346,-110.4,699,457.3), new cjs.Rectangle(-346,-110.4,699,454.8), new cjs.Rectangle(-346,-110.4,699,452.3), new cjs.Rectangle(-346,-110.4,699,449.8), new cjs.Rectangle(-346,-110.4,699,447.3), new cjs.Rectangle(-346,-110.4,699,444.9), new cjs.Rectangle(-346,-110.4,699,439.7), new cjs.Rectangle(-346,-110.4,699,434.6), new cjs.Rectangle(-346,-110.4,699,423.3), new cjs.Rectangle(-346,-110.4,699,426.5), new cjs.Rectangle(-346,-110.4,699,429.8), new cjs.Rectangle(-346,-110.4,699,433.1), new cjs.Rectangle(-346,-110.4,699,436.5), new cjs.Rectangle(-346,-110.4,699,439.8), new cjs.Rectangle(-346,-110.4,699,443.3), new cjs.Rectangle(-346,-110.4,699,451.6), new cjs.Rectangle(-346,-110.4,699,455.6), new cjs.Rectangle(-346,-110.4,699,457.8), new cjs.Rectangle(-346,-110.4,699,446.9), new cjs.Rectangle(-346,-110.4,699,433.5), new cjs.Rectangle(-346,-110.4,699,417.8), rect=new cjs.Rectangle(-346,-110.4,699,410.9), rect, rect, rect, rect, new cjs.Rectangle(-346,-110.4,699,417.1), new cjs.Rectangle(-346,-110.4,699,426.5), new cjs.Rectangle(-346,-110.4,699,423.9), new cjs.Rectangle(-346,-110.4,699,422.9), new cjs.Rectangle(-346,-110.4,699,421.1), new cjs.Rectangle(-346,-110.4,699,418.5), new cjs.Rectangle(-346,-110.4,699,415.1), rect=new cjs.Rectangle(-346,-110.4,699,410.9), rect, new cjs.Rectangle(-346,-110.4,699,413.5), new cjs.Rectangle(-346,-110.4,699,413.7), rect=new cjs.Rectangle(-346,-110.4,699,410.9), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-346,-110.4,699,415.5), new cjs.Rectangle(-346,-110.4,699,441.6), rect=new cjs.Rectangle(-346,-110.4,699,410.9), rect, new cjs.Rectangle(-346,-110.4,705.6,410.9), new cjs.Rectangle(-346,-110.4,735.4,410.9), new cjs.Rectangle(-346,-110.4,761.3,410.9), new cjs.Rectangle(-346,-110.4,782.8,410.9), new cjs.Rectangle(-346,-110.4,800.2,410.9), new cjs.Rectangle(-346,-110.4,790.7,410.9), new cjs.Rectangle(-346,-110.4,782.4,410.9), new cjs.Rectangle(-346,-110.4,774,410.9), new cjs.Rectangle(-346,-110.4,765.2,410.9), new cjs.Rectangle(-346,-110.4,756.1,410.9), new cjs.Rectangle(-346,-110.4,746.8,410.9), new cjs.Rectangle(-346,-114.3,737.1,414.8), new cjs.Rectangle(-346,-134.2,727.1,434.7), new cjs.Rectangle(-346,-154,716.7,454.5), new cjs.Rectangle(-346,-173.2,706.2,473.7), new cjs.Rectangle(-346,-192.7,699,493.2), new cjs.Rectangle(-346,-212,699,512.5), new cjs.Rectangle(-346,-231.4,699,531.9), new cjs.Rectangle(-346,-238.8,699,539.3), new cjs.Rectangle(-346,-245.4,699,545.9), new cjs.Rectangle(-346,-250.5,699,551), new cjs.Rectangle(-346,-254.2,699,554.7), new cjs.Rectangle(-346,-256,699,556.5), new cjs.Rectangle(-346,-256.1,699,556.6), new cjs.Rectangle(-346,-254.6,699,555.1), new cjs.Rectangle(-346,-251.4,699,551.9), new cjs.Rectangle(-346,-247.2,699,547.7), new cjs.Rectangle(-346,-243.2,699,543.7), new cjs.Rectangle(-346,-240.9,699,541.4), new cjs.Rectangle(-346,-238.6,699,539.1), new cjs.Rectangle(-346,-235.9,699,536.4), new cjs.Rectangle(-346,-233,699,533.5), new cjs.Rectangle(-346,-229.8,699,530.3), new cjs.Rectangle(-346,-229.5,699,530), new cjs.Rectangle(-346,-227.3,699,527.8), new cjs.Rectangle(-346,-227.4,699,527.9), new cjs.Rectangle(-346,-225.4,699,525.9), new cjs.Rectangle(-346,-219.4,699,519.9), new cjs.Rectangle(-346,-213.1,699,513.6), new cjs.Rectangle(-346,-206.7,699,507.2), new cjs.Rectangle(-346,-200.1,699,500.6), new cjs.Rectangle(-346,-193.4,699,493.9), new cjs.Rectangle(-346,-198.9,699,499.4), rect=new cjs.Rectangle(-346,-200.2,699,500.7), rect, new cjs.Rectangle(-346,-202.6,699,503.1), new cjs.Rectangle(-346,-205.1,699,505.6), new cjs.Rectangle(-346,-207.6,699,508.1), new cjs.Rectangle(-346,-210.1,699,510.6), new cjs.Rectangle(-346,-212.6,699,513.1), new cjs.Rectangle(-346,-215.1,699,515.6), new cjs.Rectangle(-346,-217.7,699,518.2), new cjs.Rectangle(-346,-214.3,699,514.8), new cjs.Rectangle(-346,-212.1,699,512.6), new cjs.Rectangle(-346,-207.6,699,508.1), new cjs.Rectangle(-346,-201.1,699,501.6), new cjs.Rectangle(-346,-194.3,699,494.8), new cjs.Rectangle(-346,-187.2,699,487.7), new cjs.Rectangle(-346,-179.9,699,480.4), new cjs.Rectangle(-346,-172.1,699,472.6), new cjs.Rectangle(-346,-164.3,699,464.8), new cjs.Rectangle(-346,-156.1,699,456.6), new cjs.Rectangle(-346,-171.1,699,471.6), new cjs.Rectangle(-346,-182,699,482.5), new cjs.Rectangle(-346,-188.6,699,489.1), new cjs.Rectangle(-346,-191.4,699,491.9), new cjs.Rectangle(-346,-194.1,699,494.6), new cjs.Rectangle(-346,-197.9,699,498.4), new cjs.Rectangle(-346,-201.4,699,501.9), new cjs.Rectangle(-346,-204.7,699,505.2), new cjs.Rectangle(-346,-207.7,699,508.2), new cjs.Rectangle(-346,-210.6,699,511.1), new cjs.Rectangle(-346,-213.3,699,513.8), new cjs.Rectangle(-346,-213.5,699,514), new cjs.Rectangle(-346,-212.1,699,512.6), new cjs.Rectangle(-346,-212.3,699,512.8), new cjs.Rectangle(-346,-210.2,699,510.7), new cjs.Rectangle(-346,-207.2,699,507.7), new cjs.Rectangle(-346,-204.2,699,504.7), new cjs.Rectangle(-346,-201.2,699,501.7), new cjs.Rectangle(-346,-198.2,699,498.7), new cjs.Rectangle(-346,-195.2,699,495.7), new cjs.Rectangle(-346,-192.2,699,492.7), new cjs.Rectangle(-346,-189.2,699,489.7), new cjs.Rectangle(-346,-180.8,699,481.3), new cjs.Rectangle(-346,-171.6,699,472.1), new cjs.Rectangle(-346,-155.2,699,455.7), new cjs.Rectangle(-346,-157.3,699,457.8), new cjs.Rectangle(-346,-159.6,699,460.1), new cjs.Rectangle(-346,-161.8,699,462.3), new cjs.Rectangle(-346,-164.1,699,464.6), new cjs.Rectangle(-346,-166.3,699,466.8), new cjs.Rectangle(-346,-168.6,699,469.1), new cjs.Rectangle(-346,-170.8,699,471.3), new cjs.Rectangle(-346,-173.1,699,473.6), new cjs.Rectangle(-346,-175.3,699,475.8), new cjs.Rectangle(-346,-177.7,699,478.2), new cjs.Rectangle(-346,-186.9,699,487.4), new cjs.Rectangle(-346,-193.2,699,493.7), new cjs.Rectangle(-346,-196.2,699,496.7), new cjs.Rectangle(-346,-201.2,699,501.7), new cjs.Rectangle(-346,-199.1,699,499.6), new cjs.Rectangle(-346,-196.7,699,497.2), new cjs.Rectangle(-346,-194.3,699,494.8), new cjs.Rectangle(-346,-191.7,699,492.2), new cjs.Rectangle(-346,-188.9,699,489.4), new cjs.Rectangle(-346,-186,699,486.5), new cjs.Rectangle(-346,-183,699,483.5), new cjs.Rectangle(-346,-179.9,699,480.4), new cjs.Rectangle(-346,-184.1,699,484.6), new cjs.Rectangle(-346,-183.1,699,483.6), new cjs.Rectangle(-346,-179.6,699,480.1), new cjs.Rectangle(-346,-182.4,699,482.9), new cjs.Rectangle(-346,-185.3,699,485.8), new cjs.Rectangle(-346,-188.2,699,488.7), new cjs.Rectangle(-346,-191.1,699,491.6), new cjs.Rectangle(-346,-194,699,494.5), new cjs.Rectangle(-346,-196.9,699,497.4), new cjs.Rectangle(-346,-199.7,699,500.2), new cjs.Rectangle(-346,-202.6,699,503.1), new cjs.Rectangle(-346,-205.6,699,506.1), new cjs.Rectangle(-346,-208,699,508.5), new cjs.Rectangle(-346,-207.7,699,508.2), new cjs.Rectangle(-346,-208.2,699,508.7), new cjs.Rectangle(-346,-210.1,699,510.6), new cjs.Rectangle(-346,-211.8,699,512.3), new cjs.Rectangle(-346,-213.2,699,513.7), new cjs.Rectangle(-346,-214.2,699,514.7), new cjs.Rectangle(-346,-215,699,515.5), new cjs.Rectangle(-346,-215.4,699,515.9), new cjs.Rectangle(-346,-215.5,699,516), new cjs.Rectangle(-346,-215.4,699,515.9), new cjs.Rectangle(-346,-215,699,515.5), new cjs.Rectangle(-346,-214.4,699,514.9), new cjs.Rectangle(-346,-219.9,699,520.4), new cjs.Rectangle(-346,-225.7,699,526.2), new cjs.Rectangle(-346,-231.4,699,531.9), new cjs.Rectangle(-346,-237.4,699,537.9), new cjs.Rectangle(-346,-232.4,699,532.9), new cjs.Rectangle(-346,-224,700.5,524.5), new cjs.Rectangle(-346,-212.4,722,512.9), new cjs.Rectangle(-346,-198.3,739.3,498.8), new cjs.Rectangle(-346,-182.5,752.3,483), new cjs.Rectangle(-346,-175.9,762.3,476.4), new cjs.Rectangle(-346,-207.9,772.9,508.4), new cjs.Rectangle(-346,-238.5,779.2,539), new cjs.Rectangle(-346,-267.1,781.4,567.6), new cjs.Rectangle(-346,-110.4,699,410.9)];


(lib.animation2_17 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_89 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(89).call(this.frame_89).wait(1));

	// нос 3
	this.instance = new lib.pumpkin2_part10();
	this.instance.setTransform(-9.1,-13.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(58).to({rotation:-24.5,x:-10.3,y:61.5,alpha:0.012},7).to({_off:true},1).wait(24));

	// нож
	this.instance_1 = new lib.knife();
	this.instance_1.setTransform(-212.4,77,1,1,-24.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({rotation:26.5,x:-142.4,y:-96.1},7).to({x:-137.4,y:-95.1},2).to({rotation:22.1,x:-134.4,y:-56.1},6).to({rotation:-5.8,x:-148.4,y:19.8},6).to({rotation:-48.3,x:-105.4,y:103.4},3).to({rotation:-78.8,x:-34.4,y:128.4},3).to({rotation:-106.8,x:42.6,y:136.4},6).to({rotation:-125.5,x:77.6,y:106.5},3).to({rotation:-154.5,x:118.6,y:51.8},3).to({rotation:-174,x:131.6,y:13},2).to({rotation:-196.5,x:116.6,y:-49},9).to({x:127.4,y:-80.7},8).to({rotation:-242.4,x:52.4,y:-187.7},7).to({rotation:-318.9,x:-208.6,y:-201.7},13).to({rotation:-393.3,x:-293.6,y:117.2},11).wait(1));

	// нос 2
	this.instance_2 = new lib.pumpkin2_part5();
	this.instance_2.setTransform(-9.1,6.9);
	this.instance_2.alpha = 0.012;
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(7).to({_off:false},0).to({alpha:1},30).wait(53));

	// нос 1
	this.instance_3 = new lib.pumpkin2_part4();
	this.instance_3.setTransform(-9.1,-16.1);
	this.instance_3.alpha = 0.012;
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(7).to({_off:false},0).to({alpha:1},30).wait(53));

	// глаз1_1
	this.instance_4 = new lib.pumpkin2_part6();
	this.instance_4.setTransform(-83.6,-46.6);

	this.instance_5 = new lib.pumpkin2_part7();
	this.instance_5.setTransform(-80.6,-50.5);

	this.instance_6 = new lib.pumpkin2_part8();
	this.instance_6.setTransform(64.3,-46.6);

	this.instance_7 = new lib.pumpkin2_part9();
	this.instance_7.setTransform(61.8,-50.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4}]}).wait(90));

	// рот 3
	this.instance_8 = new lib.pumpkin2_part11();
	this.instance_8.setTransform(-8,51.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(90));

	// рот 2
	this.instance_9 = new lib.pumpkin2_part2();
	this.instance_9.setTransform(-8,56);
	this.instance_9.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(90));

	// рот 1
	this.instance_10 = new lib.pumpkin2_part3();
	this.instance_10.setTransform(-8.1,44.5);
	this.instance_10.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(90));

	// тыква перед
	this.instance_11 = new lib.pumpkin_front_part1();
	this.instance_11.setTransform(-9.5,5.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(90));

	// тыква вырезанная
	this.instance_12 = new lib.pumpkin2_part1();
	this.instance_12.setTransform(-9.5,5.6);
	this.instance_12.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(90));

	// тыква зад
	this.instance_13 = new lib.pumpkin_back();
	this.instance_13.setTransform(-9.5,5.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(90));

	// свеча
	this.instance_14 = new lib.candle2();
	this.instance_14.setTransform(-233.5,38.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(90));

	// тыква верх
	this.instance_15 = new lib.pumpkin_front_part2();
	this.instance_15.setTransform(-67.2,-0.8,1,1,-5);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(90));

	// стол
	this.instance_16 = new lib.table_2_img();
	this.instance_16.setTransform(-346,50.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_16).wait(90));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-349.9,-110.4,702.9,410.9);
p.frameBounds = [rect, rect=new cjs.Rectangle(-346,-110.4,699,410.9), rect, rect, rect, rect, new cjs.Rectangle(-346,-135.5,699,436), new cjs.Rectangle(-346,-176.5,699,477), new cjs.Rectangle(-346,-175.9,699,476.4), new cjs.Rectangle(-346,-175.5,699,476), new cjs.Rectangle(-346,-167.3,699,467.8), new cjs.Rectangle(-346,-159.3,699,459.8), new cjs.Rectangle(-346,-151.1,699,451.6), new cjs.Rectangle(-346,-143,699,443.5), new cjs.Rectangle(-346,-135,699,435.5), new cjs.Rectangle(-346,-127,699,427.5), rect=new cjs.Rectangle(-346,-110.4,699,410.9), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-346,-110.8,699,411.3), new cjs.Rectangle(-346,-114.8,699,415.3), new cjs.Rectangle(-346,-118.7,699,419.2), new cjs.Rectangle(-346,-122.7,699,423.2), new cjs.Rectangle(-346,-126.7,699,427.2), new cjs.Rectangle(-346,-130.6,699,431.1), new cjs.Rectangle(-346,-134.6,699,435.1), new cjs.Rectangle(-346,-139,699,439.5), new cjs.Rectangle(-346,-168.9,699,469.4), new cjs.Rectangle(-346,-197.9,699,498.4), new cjs.Rectangle(-346,-225.7,699,526.2), new cjs.Rectangle(-346,-252.1,699,552.6), new cjs.Rectangle(-346,-277.6,699,578.1), new cjs.Rectangle(-346,-301,699,601.5), new cjs.Rectangle(-346,-323,699,623.5), new cjs.Rectangle(-346,-328.4,699,628.8), new cjs.Rectangle(-346,-332.4,699,632.8), new cjs.Rectangle(-346,-334.9,699,635.4), new cjs.Rectangle(-346,-335.9,699,636.4), new cjs.Rectangle(-346,-336.6,699,637.1), new cjs.Rectangle(-346,-338.3,699,638.8), new cjs.Rectangle(-346,-338.5,699,639), new cjs.Rectangle(-346,-337.2,699,637.7), new cjs.Rectangle(-346,-334.4,699,634.8), new cjs.Rectangle(-346,-330.2,699,630.7), new cjs.Rectangle(-346,-324.6,699,625.1), new cjs.Rectangle(-346,-317.7,699,618.2), new cjs.Rectangle(-346,-309.7,699,610.2), new cjs.Rectangle(-346,-268.5,699,569), new cjs.Rectangle(-359.2,-226.1,712.2,526.6), new cjs.Rectangle(-371.8,-182.7,724.9,483.2), new cjs.Rectangle(-382.6,-138.3,735.6,438.8), new cjs.Rectangle(-391.3,-110.4,744.4,410.9), new cjs.Rectangle(-398.1,-110.4,751.1,410.9), new cjs.Rectangle(-406.8,-110.4,759.8,410.9), new cjs.Rectangle(-413.8,-110.4,766.8,410.9), new cjs.Rectangle(-418.8,-110.4,771.8,410.9), new cjs.Rectangle(-421.8,-110.4,774.9,410.9), new cjs.Rectangle(-423.2,-110.4,776.3,410.9)];


(lib.animation2_15 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_72 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(72).call(this.frame_72).wait(1));

	// глаз2_3
	this.instance = new lib.pumpkin2_part13();
	this.instance.setTransform(64.3,-47.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(57).to({rotation:59.7,x:73.3,y:53.9,alpha:0.012},7).to({_off:true},1).wait(8));

	// нож
	this.instance_1 = new lib.knife();
	this.instance_1.setTransform(258.6,-4.7,1,1,0,21.8,-158.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({skewX:-20.2,skewY:-200.2,x:209.6,y:-124.7},5).to({x:202.6,y:-118.7},2).to({skewX:-16.5,skewY:-196.5,x:221.5,y:-78.3},6).to({skewX:-1.5,skewY:-181.5,x:224.5,y:-45.7},2).to({skewX:18.7,skewY:-161.3,x:211.7,y:0.3},2).to({skewX:47.4,skewY:-132.6,x:172.7,y:57.3},3).to({x:125.7,y:85.3},10).to({rotation:-116.1,skewX:0,skewY:0,x:92.7,y:114},1).to({rotation:-92.2,x:26.7,y:137},2).to({rotation:-38.5,x:-119.3,y:67},4).to({rotation:15.9,x:-81.3,y:-117.9},9).to({rotation:34.6,x:-36.6,y:-136.9},2).to({rotation:15.8,x:-101.6,y:-56.6},9).to({x:-123.4,y:-68.6},4).to({rotation:-24.9,x:-212.4,y:77},11).wait(1));

	// глаз1_1
	this.instance_2 = new lib.pumpkin2_part6();
	this.instance_2.setTransform(-83.6,-46.6);

	this.instance_3 = new lib.pumpkin2_part7();
	this.instance_3.setTransform(-80.6,-50.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3},{t:this.instance_2}]}).wait(73));

	// глаз2_2
	this.instance_4 = new lib.pumpkin2_part8();
	this.instance_4.setTransform(64.3,-46.6);
	this.instance_4.alpha = 0.012;
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(24).to({_off:false},0).to({alpha:1},33).wait(16));

	// глаз2_1
	this.instance_5 = new lib.pumpkin2_part9();
	this.instance_5.setTransform(61.8,-50.5);
	this.instance_5.alpha = 0.012;
	this.instance_5._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(24).to({_off:false},0).to({alpha:1},33).wait(16));

	// нос 3
	this.instance_6 = new lib.pumpkin2_part10();
	this.instance_6.setTransform(-9.1,-13.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(73));

	// нос 2
	this.instance_7 = new lib.pumpkin2_part5();
	this.instance_7.setTransform(-9.1,6.9);
	this.instance_7.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(73));

	// нос 1
	this.instance_8 = new lib.pumpkin2_part4();
	this.instance_8.setTransform(-9.1,-16.1);
	this.instance_8.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(73));

	// рот 3
	this.instance_9 = new lib.pumpkin2_part11();
	this.instance_9.setTransform(-8,51.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(73));

	// рот 2
	this.instance_10 = new lib.pumpkin2_part2();
	this.instance_10.setTransform(-8,56);
	this.instance_10.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(73));

	// рот 1
	this.instance_11 = new lib.pumpkin2_part3();
	this.instance_11.setTransform(-8.1,44.5);
	this.instance_11.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(73));

	// тыква перед
	this.instance_12 = new lib.pumpkin_front_part1();
	this.instance_12.setTransform(-9.5,5.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(73));

	// тыква вырезанная
	this.instance_13 = new lib.pumpkin2_part1();
	this.instance_13.setTransform(-9.5,5.6);
	this.instance_13.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(73));

	// тыква зад
	this.instance_14 = new lib.pumpkin_back();
	this.instance_14.setTransform(-9.5,5.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(73));

	// свеча
	this.instance_15 = new lib.candle2();
	this.instance_15.setTransform(-233.5,38.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(73));

	// тыква верх
	this.instance_16 = new lib.pumpkin_front_part2();
	this.instance_16.setTransform(-67.2,-0.8,1,1,-5);

	this.timeline.addTween(cjs.Tween.get(this.instance_16).wait(73));

	// стол
	this.instance_17 = new lib.table_2_img();
	this.instance_17.setTransform(-346,50.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_17).wait(73));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-346,-110.4,744.2,410.9);
p.frameBounds = [rect, new cjs.Rectangle(-346,-110.4,738,410.9), new cjs.Rectangle(-346,-110.4,729,410.9), new cjs.Rectangle(-346,-110.4,719,410.9), new cjs.Rectangle(-346,-148,709,448.5), new cjs.Rectangle(-346,-191.5,699,492), new cjs.Rectangle(-346,-188.1,699,488.6), new cjs.Rectangle(-346,-185.5,699,486), new cjs.Rectangle(-346,-177.2,699,477.7), new cjs.Rectangle(-346,-168.8,699,469.3), new cjs.Rectangle(-346,-160.9,699.5,461.4), new cjs.Rectangle(-346,-152.6,702.9,453.1), new cjs.Rectangle(-346,-144.6,706.4,445.1), new cjs.Rectangle(-346,-136.6,709.8,437.1), new cjs.Rectangle(-346,-110.4,713,410.9), new cjs.Rectangle(-346,-110.4,713.9,410.9), new cjs.Rectangle(-346,-110.4,708.2,410.9), rect=new cjs.Rectangle(-346,-110.4,699,410.9), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-346,-139.9,699,440.4), new cjs.Rectangle(-346,-175,699,475.5), new cjs.Rectangle(-346,-205.1,699,505.6), new cjs.Rectangle(-346,-233.3,699,533.8), new cjs.Rectangle(-346,-220.4,699,520.9), new cjs.Rectangle(-346,-207.2,699,507.7), new cjs.Rectangle(-346,-194.1,699,494.6), new cjs.Rectangle(-346,-181.1,699,481.6), new cjs.Rectangle(-346,-167.5,699,468), new cjs.Rectangle(-346,-154.1,699,454.6), new cjs.Rectangle(-346,-140.8,699,441.3), new cjs.Rectangle(-346,-126.8,699,427.3), new cjs.Rectangle(-346,-113.4,699,413.9), new cjs.Rectangle(-346,-116.3,699,416.8), new cjs.Rectangle(-346,-119.3,699,419.8), new cjs.Rectangle(-346,-122.3,699,422.8), new cjs.Rectangle(-346,-125.4,699,425.9), rect=new cjs.Rectangle(-346,-110.4,699,410.9), rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-349.9,-110.4,702.9,410.9)];


(lib.animation2_13 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_67 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(67).call(this.frame_67).wait(1));

	// глаз1_3
	this.instance = new lib.pumpkin2_part12();
	this.instance.setTransform(-83.6,-47.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(52).to({rotation:-95.8,x:-84.6,y:40.9,alpha:0.012},8).to({_off:true},1).wait(7));

	// нож
	this.instance_1 = new lib.knife();
	this.instance_1.setTransform(-249,13.5,1,1,-29);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({rotation:35.2,x:-210,y:-159.5},4).to({x:-203,y:-146.5},2).to({rotation:22.8,x:-223,y:-89.5},6).to({rotation:-10.7,x:-237,y:-14.5},2).to({rotation:-59,x:-169.4,y:71.5},2).to({x:-122.4,y:100.5},10).to({rotation:0,skewX:113.2,skewY:-66.8,x:-111.4,y:116.5},1).to({skewX:51.2,skewY:-128.8,x:77.6,y:125.5},6).to({skewX:24,skewY:-156,x:95.6,y:16.5},2).to({skewX:-27.2,skewY:-207.2,x:41.6,y:-140.5},3).to({skewX:-27.2,x:34.6,y:-132.5},3).to({x:74.6,y:-82.5},11).to({skewX:21.8,skewY:-158.2,x:258.6,y:-4.7},15).wait(1));

	// глаз1_2
	this.instance_2 = new lib.pumpkin2_part6();
	this.instance_2.setTransform(-83.6,-46.6);
	this.instance_2.alpha = 0.012;
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(18).to({_off:false},0).to({alpha:1},34).wait(16));

	// глаз1_1
	this.instance_3 = new lib.pumpkin2_part7();
	this.instance_3.setTransform(-80.6,-50.5);
	this.instance_3.alpha = 0.012;
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(18).to({_off:false},0).to({alpha:1},34).wait(16));

	// глаз2_3
	this.instance_4 = new lib.pumpkin2_part13();
	this.instance_4.setTransform(64.3,-47.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(68));

	// глаз2_2
	this.instance_5 = new lib.pumpkin2_part8();
	this.instance_5.setTransform(64.3,-46.6);
	this.instance_5.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(68));

	// глаз2_1
	this.instance_6 = new lib.pumpkin2_part9();
	this.instance_6.setTransform(61.8,-50.5);
	this.instance_6.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(68));

	// нос 3
	this.instance_7 = new lib.pumpkin2_part10();
	this.instance_7.setTransform(-9.1,-13.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(68));

	// нос 2
	this.instance_8 = new lib.pumpkin2_part5();
	this.instance_8.setTransform(-9.1,6.9);
	this.instance_8.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(68));

	// нос 1
	this.instance_9 = new lib.pumpkin2_part4();
	this.instance_9.setTransform(-9.1,-16.1);
	this.instance_9.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(68));

	// рот 3
	this.instance_10 = new lib.pumpkin2_part11();
	this.instance_10.setTransform(-8,51.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(68));

	// рот 2
	this.instance_11 = new lib.pumpkin2_part2();
	this.instance_11.setTransform(-8,56);
	this.instance_11.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(68));

	// рот 1
	this.instance_12 = new lib.pumpkin2_part3();
	this.instance_12.setTransform(-8.1,44.5);
	this.instance_12.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(68));

	// тыква перед
	this.instance_13 = new lib.pumpkin_front_part1();
	this.instance_13.setTransform(-9.5,5.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(68));

	// тыква вырезанная
	this.instance_14 = new lib.pumpkin2_part1();
	this.instance_14.setTransform(-9.5,5.6);
	this.instance_14.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(68));

	// тыква зад
	this.instance_15 = new lib.pumpkin_back();
	this.instance_15.setTransform(-9.5,5.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(68));

	// свеча
	this.instance_16 = new lib.candle2();
	this.instance_16.setTransform(-233.5,38.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_16).wait(68));

	// тыква верх
	this.instance_17 = new lib.pumpkin_front_part2();
	this.instance_17.setTransform(-67.2,-0.8,1,1,-5);

	this.timeline.addTween(cjs.Tween.get(this.instance_17).wait(68));

	// стол
	this.instance_18 = new lib.table_2_img();
	this.instance_18.setTransform(-346,50.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_18).wait(68));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-383,-110.4,736,410.9);
p.frameBounds = [rect, new cjs.Rectangle(-382.7,-110.4,735.7,410.9), new cjs.Rectangle(-373.2,-110.4,726.3,410.9), new cjs.Rectangle(-360.7,-180.3,713.8,480.8), new cjs.Rectangle(-346,-257.1,699,557.6), new cjs.Rectangle(-346,-250.3,699,550.8), new cjs.Rectangle(-346,-244.1,699,544.6), new cjs.Rectangle(-346,-230.4,699,530.9), new cjs.Rectangle(-346,-217,699,517.5), new cjs.Rectangle(-346.8,-203.5,699.8,504), new cjs.Rectangle(-352.1,-189.4,705.1,489.9), new cjs.Rectangle(-357,-175.6,710.1,476.1), new cjs.Rectangle(-362,-161.9,715,462.4), new cjs.Rectangle(-374.1,-110.4,727.2,410.9), new cjs.Rectangle(-380.9,-110.4,734,410.9), rect=new cjs.Rectangle(-346,-110.4,699,410.9), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-346,-131.3,699,431.8), new cjs.Rectangle(-346,-222.4,699,522.9), new cjs.Rectangle(-346,-219.3,699,519.8), new cjs.Rectangle(-346,-216.6,699,517.1), new cjs.Rectangle(-346,-214.4,699,514.9), new cjs.Rectangle(-346,-209.4,699,509.9), new cjs.Rectangle(-346,-204.9,699,505.4), new cjs.Rectangle(-346,-200.3,699,500.8), new cjs.Rectangle(-346,-195.8,699,496.3), new cjs.Rectangle(-346,-191.2,699,491.7), new cjs.Rectangle(-346,-186.7,699,487.2), new cjs.Rectangle(-346,-182.2,699,482.7), new cjs.Rectangle(-346,-177.6,699,478.1), new cjs.Rectangle(-346,-173.1,699,473.6), new cjs.Rectangle(-346,-168.5,699,469), new cjs.Rectangle(-346,-164.4,699,464.9), new cjs.Rectangle(-346,-151.9,699,452.4), new cjs.Rectangle(-346,-139.6,699,440.1), new cjs.Rectangle(-346,-127.1,699,427.6), new cjs.Rectangle(-346,-114.4,699,414.9), rect=new cjs.Rectangle(-346,-110.4,699,410.9), rect, rect, rect, rect, rect, new cjs.Rectangle(-346,-110.4,699.6,410.9), new cjs.Rectangle(-346,-110.4,711.4,410.9), new cjs.Rectangle(-346,-110.4,722.8,410.9), new cjs.Rectangle(-346,-110.4,733.8,410.9), new cjs.Rectangle(-346,-110.4,744.2,410.9)];


(lib.animation2_11 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// нож
	this.instance = new lib.knife();
	this.instance.setTransform(153,120.5,1,1,-20.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:-29,x:-249,y:13.5},9).wait(1));

	// тыква перед
	this.instance_1 = new lib.pumpkin_front_part1();
	this.instance_1.setTransform(-9.5,5.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(10));

	// тыква зад
	this.instance_2 = new lib.pumpkin_back();
	this.instance_2.setTransform(-9.5,5.6);
	this.instance_2.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(10));

	// свеча
	this.instance_3 = new lib.candle2();
	this.instance_3.setTransform(-233.5,38.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(10));

	// тыква верх
	this.instance_4 = new lib.pumpkin_front_part2();
	this.instance_4.setTransform(-67.2,-0.8,1,1,-5);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(10));

	// стол
	this.instance_5 = new lib.table_2_img();
	this.instance_5.setTransform(-346,50.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-346,-110.4,699,410.9);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-383,-110.4,736,410.9)];


(lib.animation2_8 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_159 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(159).call(this.frame_159).wait(1));

	// сок
	this.instance = new lib.mak3();
	this.instance.setTransform(-6.5,-78.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(76).to({alpha:0.012},10).to({_off:true},1).wait(73));

	// тыква перед
	this.instance_1 = new lib.pumpkin_front_part1();
	this.instance_1.setTransform(-9.5,5.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(160));

	// ложка
	this.instance_2 = new lib.spoon();
	this.instance_2.setTransform(-161.5,-194.5,1,1,8.5);

	this.instance_3 = new lib.spoon2();
	this.instance_3.setTransform(-79.5,-34.5,1,1,38.5);
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({_off:true,rotation:38.5,x:-79.5,y:-34.5},12).wait(14).to({_off:false,rotation:14,x:39.5,y:-257.5},7).to({rotation:-1,x:-157.5,y:-197.5},7).to({_off:true,rotation:38.5,x:-79.5,y:-34.5},11).wait(12).to({_off:false,rotation:14,x:8.5,y:-257.5},7).to({rotation:-1,x:-157.5,y:-197.5},6).to({_off:true,rotation:38.5,x:-79.5,y:-34.5},11).wait(12).to({_off:false,rotation:14,x:36.5,y:-280.5},7).to({rotation:-1,x:-157.5,y:-197.5},6).to({_off:true,rotation:38.5,x:-79.5,y:-34.5},11).wait(12).to({_off:false,rotation:14,x:80.5,y:-270.5},7).to({rotation:-16,x:-143.5,y:-231.5},9).to({rotation:-31,x:-315.5,y:-170.5,alpha:0.012},7).to({_off:true},1).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({_off:false},12).to({rotation:2.5,x:-21.5,y:-267.5},14).to({_off:true,rotation:14,x:39.5,y:-257.5},7).wait(7).to({_off:false,rotation:38.5,x:-79.5,y:-34.5},11).to({rotation:2.5,x:-21.5,y:-267.5},12).to({_off:true,rotation:14,x:8.5,y:-257.5},7).wait(6).to({_off:false,rotation:38.5,x:-79.5,y:-34.5},11).to({rotation:2.5,x:-21.5,y:-267.5},12).to({_off:true,rotation:14,x:36.5,y:-280.5},7).wait(6).to({_off:false,rotation:38.5,x:-79.5,y:-34.5},11).to({rotation:2.5,x:-21.5,y:-267.5},12).to({_off:true,rotation:14,x:80.5,y:-270.5},7).wait(18));

	// Слой 7
	this.instance_4 = new lib.mak2();
	this.instance_4.setTransform(190.5,-178.5,1.154,0.698);
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(142).to({_off:false},0).wait(9).to({x:358.5,y:-145.5,alpha:0.012},7).to({_off:true},1).wait(1));

	// Слой 6
	this.instance_5 = new lib.mak2();
	this.instance_5.setTransform(145.5,-204.5,1.154,0.698);
	this.instance_5._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(106).to({_off:false},0).wait(45).to({x:313.5,y:-171.5,alpha:0.012},7).to({_off:true},1).wait(1));

	// Слой 5
	this.instance_6 = new lib.mak2();
	this.instance_6.setTransform(102.5,-160.5,1.154,0.698);
	this.instance_6._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(70).to({_off:false},0).wait(81).to({x:270.5,y:-127.5,alpha:0.012},7).to({_off:true},1).wait(1));

	// Слой 4
	this.instance_7 = new lib.mak2();
	this.instance_7.setTransform(145.5,-170.5,1.154,0.698);
	this.instance_7._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(33).to({_off:false},0).wait(118).to({x:313.5,y:-137.5,alpha:0.012},7).to({_off:true},1).wait(1));

	// Слой 2
	this.instance_8 = new lib.plate();
	this.instance_8.setTransform(365.5,-61.5);
	this.instance_8.alpha = 0.012;
	this.instance_8._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(12).to({_off:false},0).to({x:143.5,y:-177.4,alpha:1},14).wait(125).to({x:311.5,y:-144.4,alpha:0.012},7).to({_off:true},1).wait(1));

	// тыква зад
	this.instance_9 = new lib.pumpkin_back();
	this.instance_9.setTransform(-9.5,5.6);
	this.instance_9.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(160));

	// свеча
	this.instance_10 = new lib.candle2();
	this.instance_10.setTransform(-233.5,38.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(160));

	// нож
	this.instance_11 = new lib.knife();
	this.instance_11.setTransform(153,120.5,1,1,-20.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(160));

	// тыква верх
	this.instance_12 = new lib.pumpkin_front_part2();
	this.instance_12.setTransform(-67.2,-0.8,1,1,-5);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(160));

	// стол
	this.instance_13 = new lib.table_2_img();
	this.instance_13.setTransform(-346,50.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(160));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-346,-284.2,699,584.7);
p.frameBounds = [rect, new cjs.Rectangle(-346,-275.7,699,576.2), new cjs.Rectangle(-346,-267.2,699,567.7), new cjs.Rectangle(-346,-258.4,699,558.9), new cjs.Rectangle(-346,-249.5,699,550), new cjs.Rectangle(-346,-240.4,699,540.9), new cjs.Rectangle(-346,-231,699,531.5), new cjs.Rectangle(-346,-221.5,699,522), new cjs.Rectangle(-346,-211.7,699,512.2), new cjs.Rectangle(-346,-201.6,699,502.1), new cjs.Rectangle(-346,-191.4,699,491.9), new cjs.Rectangle(-346,-180.9,699,481.4), new cjs.Rectangle(-346,-170.2,823.5,470.7), new cjs.Rectangle(-346,-183.8,807.7,484.3), new cjs.Rectangle(-346,-197.7,791.8,498.2), new cjs.Rectangle(-346,-211.2,776,511.7), new cjs.Rectangle(-346,-224.2,760.1,524.7), new cjs.Rectangle(-346,-237.3,744.2,537.8), new cjs.Rectangle(-346,-250.1,728.4,550.6), new cjs.Rectangle(-346,-262.7,712.5,563.2), new cjs.Rectangle(-346,-274.7,699,575.2), new cjs.Rectangle(-346,-286.9,699,587.3), new cjs.Rectangle(-346,-298.8,699,599.3), new cjs.Rectangle(-346,-310.5,699,611), new cjs.Rectangle(-346,-321.8,699,622.3), new cjs.Rectangle(-346,-333.2,699,633.7), new cjs.Rectangle(-346,-344.7,699,645.2), new cjs.Rectangle(-346,-346.4,699,646.9), new cjs.Rectangle(-346,-348.6,699,649.1), new cjs.Rectangle(-346,-350.4,699,650.8), new cjs.Rectangle(-346,-352.5,699,653), new cjs.Rectangle(-346,-354.1,699,654.6), new cjs.Rectangle(-346,-356,699,656.5), new cjs.Rectangle(-346,-357.9,699,658.3), new cjs.Rectangle(-346,-345.1,699,645.6), new cjs.Rectangle(-346,-332.1,699,632.6), new cjs.Rectangle(-346,-319.5,699,620), new cjs.Rectangle(-346,-306.2,699,606.7), new cjs.Rectangle(-346,-293.3,699,593.8), new cjs.Rectangle(-346,-279.9,699,580.3), new cjs.Rectangle(-346,-271.2,699,571.7), new cjs.Rectangle(-346,-259.8,699,560.3), new cjs.Rectangle(-346,-252.4,699,552.9), new cjs.Rectangle(-346,-245.2,699,545.7), rect=new cjs.Rectangle(-346,-240.4,699,540.9), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-346,-248.1,699,548.6), new cjs.Rectangle(-346,-262.7,699,563.2), new cjs.Rectangle(-346,-277,699,577.5), new cjs.Rectangle(-346,-291,699,591.5), new cjs.Rectangle(-346,-304.7,699,605.2), new cjs.Rectangle(-346,-318.2,699,618.7), new cjs.Rectangle(-346,-331.4,699,631.9), new cjs.Rectangle(-346,-344.7,699,645.2), new cjs.Rectangle(-346,-346.4,699,646.9), new cjs.Rectangle(-346,-348.6,699,649.1), new cjs.Rectangle(-346,-350.4,699,650.8), new cjs.Rectangle(-346,-352.5,699,653), new cjs.Rectangle(-346,-354.1,699,654.6), new cjs.Rectangle(-346,-356,699,656.5), new cjs.Rectangle(-346,-357.9,699,658.3), new cjs.Rectangle(-346,-343.1,699,643.6), new cjs.Rectangle(-346,-328.2,699,628.7), new cjs.Rectangle(-346,-313.1,699,613.6), new cjs.Rectangle(-346,-297.8,699,598.3), new cjs.Rectangle(-346,-282.4,699,582.8), new cjs.Rectangle(-346,-271.2,699,571.7), new cjs.Rectangle(-346,-259.8,699,560.3), new cjs.Rectangle(-346,-252.4,699,552.9), new cjs.Rectangle(-346,-245.2,699,545.7), rect=new cjs.Rectangle(-346,-240.4,699,540.9), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-346,-248.1,699,548.6), new cjs.Rectangle(-346,-262.7,699,563.2), new cjs.Rectangle(-346,-277,699,577.5), new cjs.Rectangle(-346,-291,699,591.5), new cjs.Rectangle(-346,-304.7,699,605.2), new cjs.Rectangle(-346,-318.2,699,618.7), new cjs.Rectangle(-346,-331.4,699,631.9), new cjs.Rectangle(-346,-344.7,699,645.2), new cjs.Rectangle(-346,-349.7,699,650.2), new cjs.Rectangle(-346,-355.2,699,655.7), new cjs.Rectangle(-346,-360.2,699,660.7), new cjs.Rectangle(-346,-365.6,699,666.1), new cjs.Rectangle(-346,-370.5,699,671), new cjs.Rectangle(-346,-375.7,699,676.2), new cjs.Rectangle(-346,-380.9,699,681.3), new cjs.Rectangle(-346,-362.2,699,662.7), new cjs.Rectangle(-346,-343.5,699,644), new cjs.Rectangle(-346,-324.6,699,625.1), new cjs.Rectangle(-346,-305.4,699,605.9), new cjs.Rectangle(-346,-286.2,699,586.7), new cjs.Rectangle(-346,-271.2,699,571.7), new cjs.Rectangle(-346,-259.8,699,560.3), new cjs.Rectangle(-346,-252.4,699,552.9), new cjs.Rectangle(-346,-245.2,699,545.7), rect=new cjs.Rectangle(-346,-240.4,699,540.9), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-346,-248.1,699,548.6), new cjs.Rectangle(-346,-262.7,699,563.2), new cjs.Rectangle(-346,-277,699,577.5), new cjs.Rectangle(-346,-291,699,591.5), new cjs.Rectangle(-346,-304.7,699,605.2), new cjs.Rectangle(-346,-318.2,699,618.7), new cjs.Rectangle(-346,-331.4,699,631.9), new cjs.Rectangle(-346,-344.7,699,645.2), new cjs.Rectangle(-346,-348.3,699,648.8), new cjs.Rectangle(-346,-352.3,699,652.8), new cjs.Rectangle(-346,-356,699,656.5), new cjs.Rectangle(-346,-359.9,699,660.3), new cjs.Rectangle(-346,-363.4,699,663.8), new cjs.Rectangle(-346,-367.1,699,667.6), new cjs.Rectangle(-346,-370.9,699,671.3), new cjs.Rectangle(-346,-359.8,699,660.3), new cjs.Rectangle(-346,-348.9,699,649.4), new cjs.Rectangle(-346,-337.7,699,638.2), new cjs.Rectangle(-346,-325.9,699,626.3), new cjs.Rectangle(-346,-326,699,626.5), new cjs.Rectangle(-346,-328.6,699,629.1), new cjs.Rectangle(-346,-331.3,699,631.8), new cjs.Rectangle(-346,-333.5,699,634), new cjs.Rectangle(-346,-335.5,699,636), new cjs.Rectangle(-346,-330.3,699,630.8), new cjs.Rectangle(-346,-325.4,699,625.8), new cjs.Rectangle(-362.6,-320,715.6,620.5), new cjs.Rectangle(-387.7,-314.7,740.8,615.2), new cjs.Rectangle(-412.6,-309,788.2,609.5), new cjs.Rectangle(-437.3,-303.3,836.9,603.8), new cjs.Rectangle(-462,-297.7,885.5,598.2), new cjs.Rectangle(-346,-110.4,699,410.9)];


(lib.animation2_7 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// ложка
	this.instance = new lib.spoon();
	this.instance.setTransform(-193.5,113.4,1,1,-15);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:8.5,x:-161.5,y:-194.5},9).wait(1));

	// сок
	this.instance_1 = new lib.mak3();
	this.instance_1.setTransform(-6.5,-78.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(10));

	// тыква перед
	this.instance_2 = new lib.pumpkin_front_part1();
	this.instance_2.setTransform(-9.5,5.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(10));

	// тыква зад
	this.instance_3 = new lib.pumpkin_back();
	this.instance_3.setTransform(-9.5,5.6);
	this.instance_3.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(10));

	// свеча
	this.instance_4 = new lib.candle2();
	this.instance_4.setTransform(-233.5,38.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(10));

	// нож
	this.instance_5 = new lib.knife();
	this.instance_5.setTransform(153,120.5,1,1,-20.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(10));

	// тыква верх
	this.instance_6 = new lib.pumpkin_front_part2();
	this.instance_6.setTransform(-67.2,-0.8,1,1,-5);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(10));

	// стол
	this.instance_7 = new lib.table_2_img();
	this.instance_7.setTransform(-346,50.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-346,-110.4,699,410.9);
p.frameBounds = [rect, rect, rect, rect, rect, new cjs.Rectangle(-346,-133,699,433.5), new cjs.Rectangle(-346,-164.5,699,465), new cjs.Rectangle(-346,-204.6,699,505.1), new cjs.Rectangle(-346,-244.3,699,544.8), new cjs.Rectangle(-346,-284.2,699,584.7)];


(lib.animation2_5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_119 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(119).call(this.frame_119).wait(1));

	// тыква верх
	this.instance = new lib.pumpkin_front_part2();
	this.instance.setTransform(-10.2,-162.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(91).to({rotation:-20,x:-70.2,y:-219.7},12).to({_off:true},1).wait(16));

	// нож
	this.instance_1 = new lib.knife();
	this.instance_1.setTransform(-289.5,-13.5,1,1,-48.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({rotation:-40.8,x:-228.5,y:-31.5},6).to({x:-145.6,y:-51.5},7).to({y:-34.5},8).to({rotation:-55.8,x:-79.6,y:-61.5},9).to({x:-60,y:-26.5},10).to({rotation:-85.8,x:6,y:-41.5},11).to({rotation:-95.3,x:46,y:-6.5},10).to({rotation:-110.3,x:83,y:-42.5},9).to({x:149,y:-9.5},8).to({x:184,y:-3.5},13).to({rotation:-20.3,x:153,y:120.5},14).to({rotation:-20.3},1).wait(14));

	// Слой 2
	this.instance_2 = new lib.mak3();
	this.instance_2.setTransform(-6.5,-104.5);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(45).to({_off:false},0).to({y:-78.5},29).wait(46));

	// ложка
	this.instance_3 = new lib.spoon();
	this.instance_3.setTransform(-193.5,113.4,1,1,-15);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(120));

	// тыква перед
	this.instance_4 = new lib.pumpkin_front_part1();
	this.instance_4.setTransform(-9.5,5.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(120));

	// тыква зад
	this.instance_5 = new lib.pumpkin_back();
	this.instance_5.setTransform(-9.5,5.6);
	this.instance_5.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(120));

	// свеча
	this.instance_6 = new lib.candle2();
	this.instance_6.setTransform(-233.5,38.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(120));

	// тыква верх
	this.instance_7 = new lib.pumpkin_front_part2();
	this.instance_7.setTransform(-70.2,-219.7,1,1,-20);
	this.instance_7._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(104).to({_off:false},0).to({rotation:-5,x:-67.2,y:-0.8},15).wait(1));

	// стол
	this.instance_8 = new lib.table_2_img();
	this.instance_8.setTransform(-346,50.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(120));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-398.1,-238.2,751.1,538.7);
p.frameBounds = [rect, new cjs.Rectangle(-390,-238.2,743,538.7), new cjs.Rectangle(-381.8,-238.2,734.9,538.7), new cjs.Rectangle(-373.6,-238.2,726.7,538.7), new cjs.Rectangle(-365.3,-238.2,718.4,538.7), new cjs.Rectangle(-356.9,-238.2,710,538.7), new cjs.Rectangle(-348.8,-238.2,701.9,538.7), rect=new cjs.Rectangle(-346,-238.2,699,538.7), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-346,-246.8,699,547.3), new cjs.Rectangle(-346,-255.9,699,556.4), new cjs.Rectangle(-346,-264.4,699,564.8), new cjs.Rectangle(-346,-273.3,699,573.8), new cjs.Rectangle(-346,-282.1,699,582.6), new cjs.Rectangle(-346,-290.3,699,590.8), new cjs.Rectangle(-346,-299,699,599.5), new cjs.Rectangle(-346,-307.5,699,608), new cjs.Rectangle(-346,-315.5,699,616), new cjs.Rectangle(-346,-323.9,699,624.3), new cjs.Rectangle(-346,-332.2,699,632.7), rect=new cjs.Rectangle(-346,-340.4,699,640.8), rect, new cjs.Rectangle(-346,-323.4,699,623.8), new cjs.Rectangle(-346,-306.8,699,607.3), new cjs.Rectangle(-346,-290.2,699,590.7), new cjs.Rectangle(-346,-273.6,699,574.1), new cjs.Rectangle(-346,-256.8,699,557.3), new cjs.Rectangle(-346,-240.1,699,540.6), new cjs.Rectangle(-346,-223.4,699,523.9), new cjs.Rectangle(-346,-206.6,699,507.1), new cjs.Rectangle(-346,-189.7,699,490.2), new cjs.Rectangle(-346,-172.9,699,473.4), new cjs.Rectangle(-346,-156,699,456.5), new cjs.Rectangle(-346,-139.2,699,439.7), new cjs.Rectangle(-346,-122.2,699,422.7), rect=new cjs.Rectangle(-346,-110.4,699,410.9), rect];


(lib.animation2_3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// нож
	this.instance = new lib.knife();
	this.instance.setTransform(123.5,132.4,1,1,-9.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:-48.5,x:-289.5,y:-13.5},9).wait(1));

	// ложка
	this.instance_1 = new lib.spoon();
	this.instance_1.setTransform(-193.5,113.4,1,1,-15);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(10));

	// тыква перед
	this.instance_2 = new lib.pumpkin_front_part1();
	this.instance_2.setTransform(-9.5,5.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(10));

	// тыква верх
	this.instance_3 = new lib.pumpkin_front_part2();
	this.instance_3.setTransform(-10.2,-162.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(10));

	// тыква зад
	this.instance_4 = new lib.pumpkin_back();
	this.instance_4.setTransform(-9.5,5.6);
	this.instance_4.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(10));

	// свеча
	this.instance_5 = new lib.candle2();
	this.instance_5.setTransform(-233.5,38.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(10));

	// стол
	this.instance_6 = new lib.table_2_img();
	this.instance_6.setTransform(-346,50.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-346,-238.2,699,538.7);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-358.8,-238.2,711.8,538.7), new cjs.Rectangle(-398.1,-238.2,751.1,538.7)];


(lib.animation2_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 3
	this.instance = new lib.pum0();
	this.instance.setTransform(-128.5,-63.1,0.765,0.765);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 4
	this.instance_1 = new lib.table_1_img();
	this.instance_1.setTransform(-339.5,14.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 2
	this.instance_2 = new lib.harley_0_mc();
	this.instance_2.setTransform(223,23.4,1,1,0,0,0,0,-52.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 6
	this.instance_3 = new lib.room_deco1_img();
	this.instance_3.setTransform(-398.5,-299.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 1
	this.instance_4 = new lib.background_1_img();
	this.instance_4.setTransform(-600,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,600.5);
p.frameBounds = [rect];


(lib.animation1_23 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// тыква верх
	this.instance = new lib.pumpkin_front_part2();
	this.instance.setTransform(-67.2,-212.8,1,1,-5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:0,x:-10.1,y:-163.8},9).wait(1));

	// рот2
	this.instance_1 = new lib.pumpkin1_part2();
	this.instance_1.setTransform(-14.6,20.4);

	this.instance_2 = new lib.pumpkin1_part6();
	this.instance_2.setTransform(65.3,-34.1);

	this.instance_3 = new lib.pumpkin1_part4();
	this.instance_3.setTransform(-81,-35.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3},{t:this.instance_2},{t:this.instance_1}]}).wait(10));

	// тыква конечный вырез
	this.instance_4 = new lib.pumpkin1_part1();
	this.instance_4.setTransform(-9.5,5.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(10));

	// Слой 6
	this.instance_5 = new lib.l1();
	this.instance_5.setTransform(-12.5,4.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(10));

	// свет в тыкве
	this.instance_6 = new lib.pumpkin_light1();
	this.instance_6.setTransform(-9.2,5.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(10));

	// тыква зад
	this.instance_7 = new lib.pumpkin_back();
	this.instance_7.setTransform(-9.5,5.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(10));

	// стол
	this.instance_8 = new lib.table_2_img();
	this.instance_8.setTransform(-346,50.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-346,-300.6,699,601.1);
p.frameBounds = [rect, new cjs.Rectangle(-346,-293.5,699,594), new cjs.Rectangle(-346,-286.8,699,587.3), new cjs.Rectangle(-346,-280.2,699,580.7), new cjs.Rectangle(-346,-273.4,699,573.9), new cjs.Rectangle(-346,-266.3,699,566.8), new cjs.Rectangle(-346,-259.6,699,560.1), new cjs.Rectangle(-346,-252.8,699,553.3), new cjs.Rectangle(-346,-246.1,699,546.6), new cjs.Rectangle(-346,-239.3,699,539.8)];


(lib.animation1_21 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// рот2
	this.instance = new lib.pumpkin1_part2();
	this.instance.setTransform(-14.6,20.4);

	this.instance_1 = new lib.pumpkin1_part6();
	this.instance_1.setTransform(65.3,-34.1);

	this.instance_2 = new lib.pumpkin1_part4();
	this.instance_2.setTransform(-81,-35.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(10));

	// тыква конечный вырез
	this.instance_3 = new lib.pumpkin1_part1();
	this.instance_3.setTransform(-9.5,5.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(10));

	// Слой 6
	this.instance_4 = new lib.l1();
	this.instance_4.setTransform(-12.5,4.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(10));

	// свет в тыкве
	this.instance_5 = new lib.pumpkin_light1();
	this.instance_5.setTransform(-9.2,5.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(10));

	// тыква зад
	this.instance_6 = new lib.pumpkin_back();
	this.instance_6.setTransform(-9.5,5.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(10));

	// тыква верх
	this.instance_7 = new lib.pumpkin_front_part2();
	this.instance_7.setTransform(-67.2,-0.8,1,1,-5);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).to({y:-212.8},9).wait(1));

	// стол
	this.instance_8 = new lib.table_2_img();
	this.instance_8.setTransform(-346,50.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-346,-110.4,699,410.9);
p.frameBounds = [rect, new cjs.Rectangle(-346,-111.7,699,412.2), new cjs.Rectangle(-346,-135.3,699,435.8), new cjs.Rectangle(-346,-158.8,699,459.3), new cjs.Rectangle(-346,-182.4,699,482.9), new cjs.Rectangle(-346,-206,699,506.5), new cjs.Rectangle(-346,-229.5,699,530), new cjs.Rectangle(-346,-253.1,699,553.6), new cjs.Rectangle(-346,-276.6,699,577.1), new cjs.Rectangle(-346,-300.6,699,601.1)];


(lib.animation1_19 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_72 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(72).call(this.frame_72).wait(1));

	// рот2
	this.instance = new lib.pumpkin1_part2();
	this.instance.setTransform(-14.6,20.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(73));

	// глаз2
	this.instance_1 = new lib.pumpkin1_part6();
	this.instance_1.setTransform(65.3,-34.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(73));

	// глаз1
	this.instance_2 = new lib.pumpkin1_part4();
	this.instance_2.setTransform(-81,-35.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(73));

	// тыква конечный вырез
	this.instance_3 = new lib.pumpkin1_part1();
	this.instance_3.setTransform(-9.5,5.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(73));

	// Слой 2
	this.instance_4 = new lib.lighter();
	this.instance_4.setTransform(411.5,-139.5);
	this.instance_4.alpha = 0.012;
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(8).to({_off:false},0).to({rotation:-60,x:77.5,y:-255.5,alpha:1},22).wait(15).to({rotation:0,x:411.5,y:-139.5,alpha:0.012},11).to({_off:true},1).wait(16));

	// Слой 6
	this.instance_5 = new lib.l1();
	this.instance_5.setTransform(-12.5,4.6);
	this.instance_5._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(61).to({_off:false},0).wait(12));

	// свет в тыкве
	this.instance_6 = new lib.pumpkin_light1();
	this.instance_6.setTransform(-9.2,5.8);
	this.instance_6.alpha = 0.012;
	this.instance_6._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(53).to({_off:false},0).to({alpha:1},8).wait(12));

	// свеча
	this.instance_7 = new lib.candle2();
	this.instance_7.setTransform(-233.5,38.5);

	this.instance_8 = new lib.candle2_1();
	this.instance_8.setTransform(-18.5,-183.5);
	this.instance_8._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).to({x:-222.5,y:-199.5},8).to({_off:true,x:-18.5,y:-183.5},22).wait(43));
	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(8).to({_off:false},22).wait(15).to({x:-8.5,y:66.5},12).wait(16));

	// тыква зад
	this.instance_9 = new lib.pumpkin_back();
	this.instance_9.setTransform(-9.5,5.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(73));

	// тыква верх
	this.instance_10 = new lib.pumpkin_front_part2();
	this.instance_10.setTransform(-67.2,-0.8,1,1,-5);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(73));

	// стол
	this.instance_11 = new lib.table_2_img();
	this.instance_11.setTransform(-346,50.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(73));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-346,-110.4,699,410.9);
p.frameBounds = [rect, rect, rect, new cjs.Rectangle(-346,-119.8,699,420.3), new cjs.Rectangle(-346,-149.6,699,450.1), new cjs.Rectangle(-346,-179.3,699,479.8), new cjs.Rectangle(-346,-209.1,699,509.6), new cjs.Rectangle(-346,-238.8,699,539.3), new cjs.Rectangle(-346,-268.6,857.5,569.1), new cjs.Rectangle(-346,-267.8,845.3,568.3), new cjs.Rectangle(-346,-267.1,833.2,567.6), new cjs.Rectangle(-346,-266.4,820.8,566.8), new cjs.Rectangle(-346,-265.7,808.1,566.2), new cjs.Rectangle(-346,-266.7,795.3,567.2), new cjs.Rectangle(-346,-269.7,782,570.2), new cjs.Rectangle(-346,-275.6,768.6,576.1), new cjs.Rectangle(-346,-284.1,755,584.6), new cjs.Rectangle(-346,-292.5,741,593), new cjs.Rectangle(-346,-300.6,726.7,601.1), new cjs.Rectangle(-346,-308.2,712.1,608.7), new cjs.Rectangle(-346,-315.9,699,616.3), new cjs.Rectangle(-346,-323.2,699,623.7), new cjs.Rectangle(-346,-330.3,699,630.8), new cjs.Rectangle(-346,-337.1,699,637.6), new cjs.Rectangle(-346,-343.7,699,644.2), new cjs.Rectangle(-346,-349.9,699,650.4), new cjs.Rectangle(-346,-355.9,699,656.4), new cjs.Rectangle(-346,-361.6,699,662.1), new cjs.Rectangle(-346,-367.1,699,667.6), new cjs.Rectangle(-346,-372.2,699,672.7), rect=new cjs.Rectangle(-346,-377.3,699,677.8), rect, rect=new cjs.Rectangle(-346,-377.1,699,677.6), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-346,-377.3,699,677.8), new cjs.Rectangle(-346,-367.1,699,667.6), new cjs.Rectangle(-346,-355.9,699,656.4), new cjs.Rectangle(-346,-343.7,699,644.2), new cjs.Rectangle(-346,-330.3,699,630.8), new cjs.Rectangle(-346,-315.8,699,616.3), new cjs.Rectangle(-346,-300.6,726.7,601.1), new cjs.Rectangle(-346,-284.1,755,584.6), new cjs.Rectangle(-346,-269.7,782.1,570.2), new cjs.Rectangle(-346,-263.3,808.2,563.8), new cjs.Rectangle(-346,-256,833.2,556.5), new cjs.Rectangle(-346,-247.8,857.5,548.3), rect=new cjs.Rectangle(-346,-110.4,699,410.9), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation1_17 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_150 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(150).call(this.frame_150).wait(1));

	// рот3
	this.instance = new lib.pumpkin1_part8();
	this.instance.setTransform(-14.6,19.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(142).to({rotation:-15,y:192.3,alpha:0.012},7).to({_off:true},1).wait(1));

	// Слой 2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	var mask_graphics_0 = new cjs.Graphics().p("EhUHAiIMAAAhEFMA25AAAQBmWwXXhgQUWASBL1sIPyAAIAACqMAzGAA8MAAABApg");
	var mask_graphics_60 = new cjs.Graphics().p("A7WOaMg3XAAAMACWgyIMCjFAAAMAAAA1gMgwSgA4IAAiqIv8AAQhBVs0WgSQhdAFhXAAQ0nAAhE1Vg");

	this.timeline.addTween(cjs.Tween.get(mask).to({graphics:mask_graphics_0,x:22.5,y:171.5}).wait(60).to({graphics:mask_graphics_60,x:13.5,y:-138.2}).wait(82).to({graphics:null,x:0,y:0}).wait(9));

	// нож
	this.instance_1 = new lib.knife();
	this.instance_1.setTransform(-293.5,104.1,1,1,-28.7);

	this.instance_1.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({rotation:-4.5,x:-306,y:-34.9},5).to({x:-302,y:-34.4},3).to({rotation:-26.7,x:-248,y:72.6},6).to({rotation:-56.7,x:-136,y:173.6},6).wait(10).to({rotation:-101.7,x:25,y:194.3},12).to({rotation:-131.7,x:167,y:107.4},11).to({rotation:-161.7,x:263,y:-0.6},6).to({rotation:0,skewX:-18.3,skewY:161.7,x:266,y:-112.1},1).to({skewX:-63.3,skewY:116.7,x:-100,y:-182.1},9).to({x:-95,y:-163.9},3).to({skewX:-54.4,skewY:125.7,x:-54,y:-88},5).to({skewX:-84.3,skewY:95.7,x:-95,y:-50},5).to({x:-73,y:-93.6},3).to({x:-23,y:-88.6},7).to({x:-14.5,y:-67.6},4).to({x:-2.5,y:-86.6},3).to({x:5.5,y:-70.6},3).to({x:19.5,y:-100.6},2).to({x:72.5},8).to({x:82.5,y:-58.1},5).to({x:105.5,y:-114.1},6).to({x:143.5,y:-186.6},8).to({skewX:14.7,skewY:194.7,x:305.5,y:-150.6},11).to({skewX:29.7,skewY:209.7,x:403.5,y:-56.6,alpha:0.012},7).to({_off:true},1).wait(1));

	// Слой 4
	this.instance_2 = new lib.pumpkin1_part2();
	this.instance_2.setTransform(-14.6,20.4);

	this.instance_3 = new lib.pumpkin1_part6();
	this.instance_3.setTransform(65.3,-34.1);

	this.instance_4 = new lib.pumpkin1_part4();
	this.instance_4.setTransform(-81,-35.1);

	this.instance_5 = new lib.pumpkin1_part1();
	this.instance_5.setTransform(-9.5,5.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]},143).wait(8));

	// рот2
	this.instance_6 = new lib.pumpkin1_part2();
	this.instance_6.setTransform(-14.6,20.4);
	this.instance_6.alpha = 0.012;
	this.instance_6._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(42).to({_off:false},0).to({alpha:1},100).wait(9));

	// рот1
	this.instance_7 = new lib.pumpkin1_part3();
	this.instance_7.setTransform(-15.1,19);
	this.instance_7.alpha = 0.012;
	this.instance_7._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(42).to({_off:false},0).to({alpha:1},100).wait(9));

	// глаз2
	this.instance_8 = new lib.pumpkin1_part6();
	this.instance_8.setTransform(65.3,-34.1);

	this.instance_9 = new lib.pumpkin1_part7();
	this.instance_9.setTransform(66,-53);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_9},{t:this.instance_8}]}).wait(151));

	// глаз1
	this.instance_10 = new lib.pumpkin1_part4();
	this.instance_10.setTransform(-81,-35.1);

	this.instance_11 = new lib.pumpkin1_part5();
	this.instance_11.setTransform(-82,-53.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_11},{t:this.instance_10}]}).wait(151));

	// тыква конечный вырез
	this.instance_12 = new lib.pumpkin1_part1();
	this.instance_12.setTransform(-9.5,5.6);
	this.instance_12.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(151));

	// тыква перед
	this.instance_13 = new lib.pumpkin_front_part1();
	this.instance_13.setTransform(-9.5,5.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(151));

	// тыква зад
	this.instance_14 = new lib.pumpkin_back();
	this.instance_14.setTransform(-9.5,5.6);
	this.instance_14.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(151));

	// свеча
	this.instance_15 = new lib.candle2();
	this.instance_15.setTransform(-233.5,38.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(151));

	// тыква верх
	this.instance_16 = new lib.pumpkin_front_part2();
	this.instance_16.setTransform(-67.2,-0.8,1,1,-5);

	this.timeline.addTween(cjs.Tween.get(this.instance_16).wait(151));

	// стол
	this.instance_17 = new lib.table_2_img();
	this.instance_17.setTransform(-346,50.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_17).wait(151));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-427.9,-110.4,780.9,410.9);
p.frameBounds = [rect, new cjs.Rectangle(-434.2,-110.4,787.2,410.9), new cjs.Rectangle(-439.6,-110.4,792.6,410.9), new cjs.Rectangle(-444.1,-110.4,797.1,410.9), new cjs.Rectangle(-447.5,-110.4,800.6,410.9), new cjs.Rectangle(-450,-110.4,803.1,410.9), new cjs.Rectangle(-448.6,-110.4,801.7,410.9), new cjs.Rectangle(-447.3,-110.4,800.4,410.9), new cjs.Rectangle(-446,-110.4,799.1,410.9), new cjs.Rectangle(-437.1,-110.4,790.2,410.9), new cjs.Rectangle(-427.7,-110.4,780.7,410.9), new cjs.Rectangle(-417.6,-110.4,770.7,410.9), new cjs.Rectangle(-407,-110.4,760,410.9), new cjs.Rectangle(-395.8,-110.4,748.9,410.9), new cjs.Rectangle(-384.1,-110.4,737.1,410.9), new cjs.Rectangle(-360.6,-110.4,713.7,410.9), rect=new cjs.Rectangle(-346,-110.4,699,410.9), rect, rect, rect, new cjs.Rectangle(-346,-110.4,699,413.6), rect=new cjs.Rectangle(-346,-110.4,699,413.4), rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-346,-110.4,699,413.6), new cjs.Rectangle(-346,-110.4,699,419.1), new cjs.Rectangle(-346,-110.4,699,424.1), new cjs.Rectangle(-346,-110.4,699,428.4), new cjs.Rectangle(-346,-110.4,699,432.3), new cjs.Rectangle(-346,-110.4,699,435.6), new cjs.Rectangle(-346,-110.4,699,438.2), new cjs.Rectangle(-346,-110.4,699,440.2), new cjs.Rectangle(-346,-110.4,699,441.6), new cjs.Rectangle(-346,-110.4,699,442.6), new cjs.Rectangle(-346,-110.4,699,445.2), new cjs.Rectangle(-346,-110.4,699,447.1), new cjs.Rectangle(-346,-110.4,699,448.5), new cjs.Rectangle(-346,-110.4,699,439.8), new cjs.Rectangle(-346,-110.4,699,431), new cjs.Rectangle(-346,-110.4,699,421.7), new cjs.Rectangle(-346,-110.4,699,412.2), rect=new cjs.Rectangle(-346,-110.4,699,410.9), rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-346,-110.4,711.4,410.9), new cjs.Rectangle(-346,-110.4,731.4,410.9), new cjs.Rectangle(-346,-110.4,750.5,410.9), new cjs.Rectangle(-346,-174.7,753.5,475.2), new cjs.Rectangle(-346,-193.4,709.7,493.9), new cjs.Rectangle(-346,-211.7,699,512.2), new cjs.Rectangle(-346,-229.3,699,529.8), new cjs.Rectangle(-346,-246.2,699,546.7), new cjs.Rectangle(-346,-262.5,699,563), new cjs.Rectangle(-346,-277.7,699,578.2), new cjs.Rectangle(-346,-292.2,699,592.7), new cjs.Rectangle(-346,-305.6,699,606.1), new cjs.Rectangle(-346,-318.2,699,618.7), new cjs.Rectangle(-346,-312.1,699,612.6), new cjs.Rectangle(-346,-306,699,606.5), new cjs.Rectangle(-346,-300,699,600.5), new cjs.Rectangle(-346,-283.1,699,583.6), new cjs.Rectangle(-346,-266.2,699,566.7), new cjs.Rectangle(-346,-249.2,699,549.7), new cjs.Rectangle(-346,-232.1,699,532.6), new cjs.Rectangle(-346,-215,699,515.5), new cjs.Rectangle(-346,-213.7,699,514.2), new cjs.Rectangle(-346,-211.1,699,511.6), new cjs.Rectangle(-346,-207,699,507.5), new cjs.Rectangle(-346,-201.3,699,501.8), new cjs.Rectangle(-346,-194.1,699,494.6), new cjs.Rectangle(-346,-208.7,699,509.2), new cjs.Rectangle(-346,-223.2,699,523.7), new cjs.Rectangle(-346,-237.7,699,538.2), new cjs.Rectangle(-346,-237,699,537.5), new cjs.Rectangle(-346,-236.2,699,536.7), new cjs.Rectangle(-346,-235.5,699,536), new cjs.Rectangle(-346,-234.8,699,535.3), new cjs.Rectangle(-346,-234.1,699,534.6), new cjs.Rectangle(-346,-233.4,699,533.9), new cjs.Rectangle(-346,-232.7,699,533.2), new cjs.Rectangle(-346,-227.4,699,527.9), new cjs.Rectangle(-346,-222.1,699,522.6), new cjs.Rectangle(-346,-216.9,699,517.4), new cjs.Rectangle(-346,-211.7,699,512.2), new cjs.Rectangle(-346,-218,699,518.5), new cjs.Rectangle(-346,-224.3,699,524.8), new cjs.Rectangle(-346,-230.7,699,531.2), new cjs.Rectangle(-346,-225.3,699,525.8), new cjs.Rectangle(-346,-220,699,520.5), new cjs.Rectangle(-346,-214.7,699,515.2), new cjs.Rectangle(-346,-229.7,699,530.2), rect=new cjs.Rectangle(-346,-244.7,699,545.2), rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-346,-236.1,699,536.6), new cjs.Rectangle(-346,-227.6,699,528.1), new cjs.Rectangle(-346,-219.1,699,519.6), new cjs.Rectangle(-346,-210.6,699,511.1), new cjs.Rectangle(-346,-202.2,699,502.7), new cjs.Rectangle(-346,-211.5,699,512), new cjs.Rectangle(-346,-220.8,699,521.3), new cjs.Rectangle(-346,-230.1,699,530.6), new cjs.Rectangle(-346,-239.5,699,540), new cjs.Rectangle(-346,-248.8,699,549.3), new cjs.Rectangle(-346,-258.2,699,558.7), new cjs.Rectangle(-346,-267.2,699,567.7), new cjs.Rectangle(-346,-276.3,699,576.8), new cjs.Rectangle(-346,-285.3,699,585.8), new cjs.Rectangle(-346,-294.4,699,594.8), new cjs.Rectangle(-346,-303.5,699,604), new cjs.Rectangle(-346,-312.5,699,613), new cjs.Rectangle(-346,-321.6,699,622.1), new cjs.Rectangle(-346,-330.7,699,631.2), new cjs.Rectangle(-346,-326.2,699,626.7), new cjs.Rectangle(-346,-318.2,699,618.7), new cjs.Rectangle(-346,-306.9,699,607.4), new cjs.Rectangle(-346,-292.4,699,592.8), new cjs.Rectangle(-346,-274.9,699,575.4), new cjs.Rectangle(-346,-254.8,710.4,555.3), new cjs.Rectangle(-346,-232.6,732.4,533.1), new cjs.Rectangle(-346,-208.7,750.8,509.2), new cjs.Rectangle(-346,-183.7,765.8,484.2), new cjs.Rectangle(-346,-185.9,780.8,486.4), new cjs.Rectangle(-346,-204.7,794.5,505.2), new cjs.Rectangle(-346,-196,807.6,496.5), new cjs.Rectangle(-346,-187.3,820.7,487.8), new cjs.Rectangle(-346,-178.8,833.4,479.3), new cjs.Rectangle(-346,-169.9,846.1,470.4), new cjs.Rectangle(-346,-161.1,858.5,461.6), new cjs.Rectangle(-346,-152.4,870.6,452.9), new cjs.Rectangle(-346,-143.4,882.9,443.9), new cjs.Rectangle(-346,-110.4,699,410.9)];


(lib.animation1_15 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_103 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(103).call(this.frame_103).wait(1));

	// глаз23
	this.instance = new lib.pumpkin1_part10();
	this.instance.setTransform(65.3,-48.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(93).to({rotation:90,x:71.8,y:32.4,alpha:0.012},9).to({_off:true},1).wait(1));

	// нож
	this.instance_1 = new lib.knife();
	this.instance_1.setTransform(278.5,-17,1,1,0,36.3,-143.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({skewX:-16.7,skewY:-196.7,x:218.5,y:-116.5},6).to({skewX:-16.7,x:192,y:-100.8},3).to({skewX:-7.2,skewY:-187.2,x:199.5,y:-56.8},6).to({skewX:10.7,skewY:-169.3,x:191.5,y:-12.8},6).to({skewX:55.7,skewY:-124.3,x:137,y:65.5},5).to({skewX:89.7,skewY:-90.3,x:52.5,y:82.5},7).to({skewX:99.2,skewY:-80.8,x:20.5,y:86.5},5).to({x:14,y:119.5},4).to({rotation:-83.5,skewX:0,skewY:0,x:2,y:119},1).to({rotation:-8.5,x:-143.5,y:11.9},4).to({rotation:36.5,x:-96.5,y:-141.9},4).to({rotation:45.4,x:-50.5,y:-174.9},4).to({x:-25.5,y:-153.9},4).to({rotation:33.7,x:-52,y:-116.4},8).to({rotation:11.3,x:-77,y:-58.9},7).to({x:-113,y:-66.9},7).to({rotation:-28.7,x:-293.5,y:104.1},12).wait(11));

	// глаз22
	this.instance_2 = new lib.pumpkin1_part6();
	this.instance_2.setTransform(65.3,-34.1);
	this.instance_2.alpha = 0.012;
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(26).to({_off:false},0).to({alpha:1},67).wait(11));

	// глаз21
	this.instance_3 = new lib.pumpkin1_part7();
	this.instance_3.setTransform(66,-53);
	this.instance_3.alpha = 0.012;
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(26).to({_off:false},0).to({alpha:1},67).wait(11));

	// глаз1
	this.instance_4 = new lib.pumpkin1_part4();
	this.instance_4.setTransform(-81,-35.1);

	this.instance_5 = new lib.pumpkin1_part5();
	this.instance_5.setTransform(-82,-53.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4}]}).wait(104));

	// рот3
	this.instance_6 = new lib.pumpkin1_part8();
	this.instance_6.setTransform(-14.6,19.4);
	this.instance_6.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(104));

	// рот2
	this.instance_7 = new lib.pumpkin1_part2();
	this.instance_7.setTransform(-14.6,20.4);
	this.instance_7.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(104));

	// рот1
	this.instance_8 = new lib.pumpkin1_part3();
	this.instance_8.setTransform(-15.1,19);
	this.instance_8.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(104));

	// тыква конечный вырез
	this.instance_9 = new lib.pumpkin1_part1();
	this.instance_9.setTransform(-9.5,5.6);
	this.instance_9.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(104));

	// тыква перед
	this.instance_10 = new lib.pumpkin_front_part1();
	this.instance_10.setTransform(-9.5,5.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(104));

	// тыква зад
	this.instance_11 = new lib.pumpkin_back();
	this.instance_11.setTransform(-9.5,5.6);
	this.instance_11.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(104));

	// свеча
	this.instance_12 = new lib.candle2();
	this.instance_12.setTransform(-233.5,38.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(104));

	// тыква верх
	this.instance_13 = new lib.pumpkin_front_part2();
	this.instance_13.setTransform(-67.2,-0.8,1,1,-5);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(104));

	// стол
	this.instance_14 = new lib.table_2_img();
	this.instance_14.setTransform(-346,50.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(104));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-346,-116.5,750.7,417);
p.frameBounds = [rect, new cjs.Rectangle(-346,-115.6,749.8,416.1), new cjs.Rectangle(-346,-113.1,745.8,413.6), new cjs.Rectangle(-346,-110.4,738.5,410.9), new cjs.Rectangle(-346,-110.4,727.7,410.9), new cjs.Rectangle(-346,-137.5,718.6,438), new cjs.Rectangle(-346,-175.3,706.7,475.8), new cjs.Rectangle(-346,-169.8,699,470.3), new cjs.Rectangle(-346,-164.5,699,465), new cjs.Rectangle(-346,-159.6,699,460.1), new cjs.Rectangle(-346,-148.5,699,449), new cjs.Rectangle(-346,-137.6,699,438.1), new cjs.Rectangle(-346,-126.3,699,426.8), new cjs.Rectangle(-346,-115.2,699,415.7), rect=new cjs.Rectangle(-346,-110.4,699,410.9), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-346,-117.1,699,417.6), new cjs.Rectangle(-346,-180.8,699,481.3), new cjs.Rectangle(-346,-241.8,699,542.3), new cjs.Rectangle(-346,-253.7,699,554.2), new cjs.Rectangle(-346,-265.8,699,566.3), new cjs.Rectangle(-346,-277.8,699,578.3), new cjs.Rectangle(-346,-289.8,699,590.3), new cjs.Rectangle(-346,-284.2,699,584.7), new cjs.Rectangle(-346,-279,699,579.5), new cjs.Rectangle(-346,-273.7,699,574.2), new cjs.Rectangle(-346,-268.8,699,569.3), new cjs.Rectangle(-346,-261.5,699,562), new cjs.Rectangle(-346,-254.7,699,555.2), new cjs.Rectangle(-346,-247.6,699,548.1), new cjs.Rectangle(-346,-240.4,699,540.9), new cjs.Rectangle(-346,-233.1,699,533.6), new cjs.Rectangle(-346,-225.7,699,526.2), new cjs.Rectangle(-346,-218.4,699,518.9), new cjs.Rectangle(-346,-211.2,699,511.7), new cjs.Rectangle(-346,-196.7,699,497.2), new cjs.Rectangle(-346,-181.9,699,482.4), new cjs.Rectangle(-346,-166.9,699,467.4), new cjs.Rectangle(-346,-151.7,699,452.2), new cjs.Rectangle(-346,-136.1,699,436.6), new cjs.Rectangle(-346,-120.4,699,420.9), rect=new cjs.Rectangle(-346,-110.4,699,410.9), rect, rect, rect, rect, new cjs.Rectangle(-346,-110.7,699,411.2), new cjs.Rectangle(-346,-111.9,699,412.4), new cjs.Rectangle(-346,-113,699,413.5), rect=new cjs.Rectangle(-346,-110.4,699,410.9), rect, rect, rect, rect, new cjs.Rectangle(-347.4,-110.4,700.4,410.9), new cjs.Rectangle(-361.9,-110.4,715,410.9), new cjs.Rectangle(-376.1,-110.4,729.1,410.9), new cjs.Rectangle(-389.7,-110.4,742.7,410.9), new cjs.Rectangle(-402.8,-110.4,755.8,410.9), new cjs.Rectangle(-415.5,-110.4,768.5,410.9), rect=new cjs.Rectangle(-427.9,-110.4,780.9,410.9), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation1_13 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_99 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(99).call(this.frame_99).wait(1));

	// глаз23
	this.instance = new lib.pumpkin1_part10();
	this.instance.setTransform(65.3,-48.1);
	this.instance.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(100));

	// глаз22
	this.instance_1 = new lib.pumpkin1_part6();
	this.instance_1.setTransform(65.3,-34.1);
	this.instance_1.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(100));

	// глаз21
	this.instance_2 = new lib.pumpkin1_part7();
	this.instance_2.setTransform(66,-53);
	this.instance_2.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(100));

	// глаз13
	this.instance_3 = new lib.pumpkin1_part9();
	this.instance_3.setTransform(-81.1,-48.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(87).to({rotation:-68.5,x:-87.6,y:31.9,alpha:0.012},9).to({_off:true},1).wait(3));

	// нож
	this.instance_4 = new lib.knife();
	this.instance_4.setTransform(-249,13.5,1,1,-29);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).to({rotation:40,x:-189.5,y:-149},4).to({rotation:30,x:-211,y:-110},5).to({rotation:-20.4,x:-209.5,y:6},7).to({rotation:-55.4,x:-150.5,y:68},8).to({rotation:-95.9,x:-55.5,y:89},8).to({x:-43},8).to({x:-42,y:129.5},7).to({rotation:0,skewX:95.9,skewY:-84.1},1).to({skewX:32.4,skewY:-147.6,x:89,y:32},3).to({skewX:-9.1,skewY:-189.1,x:96,y:-60.5},4).to({skewX:-9.1,x:68.5,y:-107.5},5).to({skewX:-31.6,skewY:-211.6,x:25.5,y:-130.5},7).to({skewX:-22.1,skewY:-202.1,x:49.5,y:-104},6).to({skewX:-7.1,skewY:-187.1,x:61.5,y:-63.5},6).to({skewX:-0.9,skewY:-180.9,x:70.5,y:-37.5},8).to({skewX:36.3,skewY:-143.7,x:278.5,y:-17},12).wait(1));

	// глаз12
	this.instance_5 = new lib.pumpkin1_part4();
	this.instance_5.setTransform(-81,-35.1);
	this.instance_5.alpha = 0.012;
	this.instance_5._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(32).to({_off:false},0).to({alpha:1},55).wait(13));

	// глаз11
	this.instance_6 = new lib.pumpkin1_part5();
	this.instance_6.setTransform(-82,-53.1);
	this.instance_6.alpha = 0.012;
	this.instance_6._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(32).to({_off:false},0).to({alpha:1},55).wait(13));

	// рот3
	this.instance_7 = new lib.pumpkin1_part8();
	this.instance_7.setTransform(-14.6,19.4);
	this.instance_7.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(100));

	// рот2
	this.instance_8 = new lib.pumpkin1_part2();
	this.instance_8.setTransform(-14.6,20.4);
	this.instance_8.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(100));

	// рот1
	this.instance_9 = new lib.pumpkin1_part3();
	this.instance_9.setTransform(-15.1,19);
	this.instance_9.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(100));

	// тыква конечный вырез
	this.instance_10 = new lib.pumpkin1_part1();
	this.instance_10.setTransform(-9.5,5.6);
	this.instance_10.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(100));

	// тыква перед
	this.instance_11 = new lib.pumpkin_front_part1();
	this.instance_11.setTransform(-9.5,5.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(100));

	// тыква зад
	this.instance_12 = new lib.pumpkin_back();
	this.instance_12.setTransform(-9.5,5.6);
	this.instance_12.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(100));

	// свеча
	this.instance_13 = new lib.candle2();
	this.instance_13.setTransform(-233.5,38.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(100));

	// тыква верх
	this.instance_14 = new lib.pumpkin_front_part2();
	this.instance_14.setTransform(-67.2,-0.8,1,1,-5);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(100));

	// стол
	this.instance_15 = new lib.table_2_img();
	this.instance_15.setTransform(-346,50.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(100));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-383,-110.4,736,410.9);
p.frameBounds = [rect, new cjs.Rectangle(-377.8,-110.4,730.9,410.9), new cjs.Rectangle(-363.3,-110.4,716.3,410.9), new cjs.Rectangle(-346,-180.3,699,480.8), new cjs.Rectangle(-346,-255,699,555.5), new cjs.Rectangle(-346,-243.4,699,543.9), new cjs.Rectangle(-346,-232.3,699,532.8), new cjs.Rectangle(-346,-220.8,699,521.3), new cjs.Rectangle(-346,-209.2,699,509.7), new cjs.Rectangle(-346,-197.5,699,498), new cjs.Rectangle(-349.6,-165.7,702.7,466.2), new cjs.Rectangle(-353.1,-132.8,706.2,433.3), new cjs.Rectangle(-354.5,-110.4,707.5,410.9), new cjs.Rectangle(-353.5,-110.4,706.5,410.9), new cjs.Rectangle(-354,-110.4,707.1,410.9), new cjs.Rectangle(-353,-110.4,706.1,410.9), new cjs.Rectangle(-349.9,-110.4,703,410.9), rect=new cjs.Rectangle(-346,-110.4,699,410.9), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-346,-110.6,699,411.1), new cjs.Rectangle(-346,-120,699,420.5), new cjs.Rectangle(-346,-129.4,699,429.9), new cjs.Rectangle(-346,-138.8,699,439.3), new cjs.Rectangle(-346,-148.4,699,448.9), new cjs.Rectangle(-346,-159.3,699,459.8), new cjs.Rectangle(-346,-170.1,699,470.6), new cjs.Rectangle(-346,-180.4,699,480.9), new cjs.Rectangle(-346,-190.9,699,491.4), new cjs.Rectangle(-346,-201.2,699,501.7), new cjs.Rectangle(-346,-211.2,699,511.7), new cjs.Rectangle(-346,-221.1,699,521.6), new cjs.Rectangle(-346,-213.2,699,513.7), new cjs.Rectangle(-346,-205.7,699,506.2), new cjs.Rectangle(-346,-198.1,699,498.6), new cjs.Rectangle(-346,-190.1,699,490.6), new cjs.Rectangle(-346,-182.4,699,482.9), new cjs.Rectangle(-346,-174.9,699,475.4), new cjs.Rectangle(-346,-162.4,699,462.9), new cjs.Rectangle(-346,-150,699,450.5), new cjs.Rectangle(-346,-137.5,699,438), new cjs.Rectangle(-346,-124.9,699,425.4), new cjs.Rectangle(-346,-112.1,699,412.6), rect=new cjs.Rectangle(-346,-110.4,699,410.9), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-346,-110.4,708.2,410.9), new cjs.Rectangle(-346,-110.4,722.7,410.9), new cjs.Rectangle(-346,-112.1,736.8,412.6), new cjs.Rectangle(-346,-116.5,750.7,417)];


(lib.animation1_11 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// нож
	this.instance = new lib.knife();
	this.instance.setTransform(153,120.5,1,1,-20.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:-29,x:-249,y:13.5},9).wait(1));

	// тыква перед
	this.instance_1 = new lib.pumpkin_front_part1();
	this.instance_1.setTransform(-9.5,5.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(10));

	// тыква зад
	this.instance_2 = new lib.pumpkin_back();
	this.instance_2.setTransform(-9.5,5.6);
	this.instance_2.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(10));

	// свеча
	this.instance_3 = new lib.candle2();
	this.instance_3.setTransform(-233.5,38.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(10));

	// тыква верх
	this.instance_4 = new lib.pumpkin_front_part2();
	this.instance_4.setTransform(-67.2,-0.8,1,1,-5);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(10));

	// стол
	this.instance_5 = new lib.table_2_img();
	this.instance_5.setTransform(-346,50.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-346,-110.4,699,410.9);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-383,-110.4,736,410.9)];


(lib.animation1_8 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_159 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(159).call(this.frame_159).wait(1));

	// сок
	this.instance = new lib.mak3();
	this.instance.setTransform(-6.5,-78.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(76).to({alpha:0.012},10).to({_off:true},1).wait(73));

	// тыква перед
	this.instance_1 = new lib.pumpkin_front_part1();
	this.instance_1.setTransform(-9.5,5.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(160));

	// ложка
	this.instance_2 = new lib.spoon();
	this.instance_2.setTransform(-161.5,-194.5,1,1,8.5);

	this.instance_3 = new lib.spoon2();
	this.instance_3.setTransform(-79.5,-34.5,1,1,38.5);
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({_off:true,rotation:38.5,x:-79.5,y:-34.5},12).wait(14).to({_off:false,rotation:14,x:39.5,y:-257.5},7).to({rotation:-1,x:-157.5,y:-197.5},7).to({_off:true,rotation:38.5,x:-79.5,y:-34.5},11).wait(12).to({_off:false,rotation:14,x:8.5,y:-257.5},7).to({rotation:-1,x:-157.5,y:-197.5},6).to({_off:true,rotation:38.5,x:-79.5,y:-34.5},11).wait(12).to({_off:false,rotation:14,x:36.5,y:-280.5},7).to({rotation:-1,x:-157.5,y:-197.5},6).to({_off:true,rotation:38.5,x:-79.5,y:-34.5},11).wait(12).to({_off:false,rotation:14,x:80.5,y:-270.5},7).to({rotation:-16,x:-143.5,y:-231.5},9).to({rotation:-31,x:-315.5,y:-170.5,alpha:0.012},7).to({_off:true},1).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({_off:false},12).to({rotation:2.5,x:-21.5,y:-267.5},14).to({_off:true,rotation:14,x:39.5,y:-257.5},7).wait(7).to({_off:false,rotation:38.5,x:-79.5,y:-34.5},11).to({rotation:2.5,x:-21.5,y:-267.5},12).to({_off:true,rotation:14,x:8.5,y:-257.5},7).wait(6).to({_off:false,rotation:38.5,x:-79.5,y:-34.5},11).to({rotation:2.5,x:-21.5,y:-267.5},12).to({_off:true,rotation:14,x:36.5,y:-280.5},7).wait(6).to({_off:false,rotation:38.5,x:-79.5,y:-34.5},11).to({rotation:2.5,x:-21.5,y:-267.5},12).to({_off:true,rotation:14,x:80.5,y:-270.5},7).wait(18));

	// Слой 7
	this.instance_4 = new lib.mak2();
	this.instance_4.setTransform(190.5,-178.5,1.154,0.698);
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(142).to({_off:false},0).wait(9).to({x:358.5,y:-145.5,alpha:0.012},7).to({_off:true},1).wait(1));

	// Слой 6
	this.instance_5 = new lib.mak2();
	this.instance_5.setTransform(145.5,-204.5,1.154,0.698);
	this.instance_5._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(106).to({_off:false},0).wait(45).to({x:313.5,y:-171.5,alpha:0.012},7).to({_off:true},1).wait(1));

	// Слой 5
	this.instance_6 = new lib.mak2();
	this.instance_6.setTransform(102.5,-160.5,1.154,0.698);
	this.instance_6._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(70).to({_off:false},0).wait(81).to({x:270.5,y:-127.5,alpha:0.012},7).to({_off:true},1).wait(1));

	// Слой 4
	this.instance_7 = new lib.mak2();
	this.instance_7.setTransform(145.5,-170.5,1.154,0.698);
	this.instance_7._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(33).to({_off:false},0).wait(118).to({x:313.5,y:-137.5,alpha:0.012},7).to({_off:true},1).wait(1));

	// Слой 2
	this.instance_8 = new lib.plate();
	this.instance_8.setTransform(365.5,-61.5);
	this.instance_8.alpha = 0.012;
	this.instance_8._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(12).to({_off:false},0).to({x:143.5,y:-177.4,alpha:1},14).wait(125).to({x:311.5,y:-144.4,alpha:0.012},7).to({_off:true},1).wait(1));

	// тыква зад
	this.instance_9 = new lib.pumpkin_back();
	this.instance_9.setTransform(-9.5,5.6);
	this.instance_9.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(160));

	// свеча
	this.instance_10 = new lib.candle2();
	this.instance_10.setTransform(-233.5,38.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(160));

	// нож
	this.instance_11 = new lib.knife();
	this.instance_11.setTransform(153,120.5,1,1,-20.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(160));

	// тыква верх
	this.instance_12 = new lib.pumpkin_front_part2();
	this.instance_12.setTransform(-67.2,-0.8,1,1,-5);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(160));

	// стол
	this.instance_13 = new lib.table_2_img();
	this.instance_13.setTransform(-346,50.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(160));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-346,-284.2,699,584.7);
p.frameBounds = [rect, new cjs.Rectangle(-346,-275.7,699,576.2), new cjs.Rectangle(-346,-267.2,699,567.7), new cjs.Rectangle(-346,-258.4,699,558.9), new cjs.Rectangle(-346,-249.5,699,550), new cjs.Rectangle(-346,-240.4,699,540.9), new cjs.Rectangle(-346,-231,699,531.5), new cjs.Rectangle(-346,-221.5,699,522), new cjs.Rectangle(-346,-211.7,699,512.2), new cjs.Rectangle(-346,-201.6,699,502.1), new cjs.Rectangle(-346,-191.4,699,491.9), new cjs.Rectangle(-346,-180.9,699,481.4), new cjs.Rectangle(-346,-170.2,823.5,470.7), new cjs.Rectangle(-346,-183.8,807.7,484.3), new cjs.Rectangle(-346,-197.7,791.8,498.2), new cjs.Rectangle(-346,-211.2,776,511.7), new cjs.Rectangle(-346,-224.2,760.1,524.7), new cjs.Rectangle(-346,-237.3,744.2,537.8), new cjs.Rectangle(-346,-250.1,728.4,550.6), new cjs.Rectangle(-346,-262.7,712.5,563.2), new cjs.Rectangle(-346,-274.7,699,575.2), new cjs.Rectangle(-346,-286.9,699,587.3), new cjs.Rectangle(-346,-298.8,699,599.3), new cjs.Rectangle(-346,-310.5,699,611), new cjs.Rectangle(-346,-321.8,699,622.3), new cjs.Rectangle(-346,-333.2,699,633.7), new cjs.Rectangle(-346,-344.7,699,645.2), new cjs.Rectangle(-346,-346.4,699,646.9), new cjs.Rectangle(-346,-348.6,699,649.1), new cjs.Rectangle(-346,-350.4,699,650.8), new cjs.Rectangle(-346,-352.5,699,653), new cjs.Rectangle(-346,-354.1,699,654.6), new cjs.Rectangle(-346,-356,699,656.5), new cjs.Rectangle(-346,-357.9,699,658.3), new cjs.Rectangle(-346,-345.1,699,645.6), new cjs.Rectangle(-346,-332.1,699,632.6), new cjs.Rectangle(-346,-319.5,699,620), new cjs.Rectangle(-346,-306.2,699,606.7), new cjs.Rectangle(-346,-293.3,699,593.8), new cjs.Rectangle(-346,-279.9,699,580.3), new cjs.Rectangle(-346,-271.2,699,571.7), new cjs.Rectangle(-346,-259.8,699,560.3), new cjs.Rectangle(-346,-252.4,699,552.9), new cjs.Rectangle(-346,-245.2,699,545.7), rect=new cjs.Rectangle(-346,-240.4,699,540.9), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-346,-248.1,699,548.6), new cjs.Rectangle(-346,-262.7,699,563.2), new cjs.Rectangle(-346,-277,699,577.5), new cjs.Rectangle(-346,-291,699,591.5), new cjs.Rectangle(-346,-304.7,699,605.2), new cjs.Rectangle(-346,-318.2,699,618.7), new cjs.Rectangle(-346,-331.4,699,631.9), new cjs.Rectangle(-346,-344.7,699,645.2), new cjs.Rectangle(-346,-346.4,699,646.9), new cjs.Rectangle(-346,-348.6,699,649.1), new cjs.Rectangle(-346,-350.4,699,650.8), new cjs.Rectangle(-346,-352.5,699,653), new cjs.Rectangle(-346,-354.1,699,654.6), new cjs.Rectangle(-346,-356,699,656.5), new cjs.Rectangle(-346,-357.9,699,658.3), new cjs.Rectangle(-346,-343.1,699,643.6), new cjs.Rectangle(-346,-328.2,699,628.7), new cjs.Rectangle(-346,-313.1,699,613.6), new cjs.Rectangle(-346,-297.8,699,598.3), new cjs.Rectangle(-346,-282.4,699,582.8), new cjs.Rectangle(-346,-271.2,699,571.7), new cjs.Rectangle(-346,-259.8,699,560.3), new cjs.Rectangle(-346,-252.4,699,552.9), new cjs.Rectangle(-346,-245.2,699,545.7), rect=new cjs.Rectangle(-346,-240.4,699,540.9), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-346,-248.1,699,548.6), new cjs.Rectangle(-346,-262.7,699,563.2), new cjs.Rectangle(-346,-277,699,577.5), new cjs.Rectangle(-346,-291,699,591.5), new cjs.Rectangle(-346,-304.7,699,605.2), new cjs.Rectangle(-346,-318.2,699,618.7), new cjs.Rectangle(-346,-331.4,699,631.9), new cjs.Rectangle(-346,-344.7,699,645.2), new cjs.Rectangle(-346,-349.7,699,650.2), new cjs.Rectangle(-346,-355.2,699,655.7), new cjs.Rectangle(-346,-360.2,699,660.7), new cjs.Rectangle(-346,-365.6,699,666.1), new cjs.Rectangle(-346,-370.5,699,671), new cjs.Rectangle(-346,-375.7,699,676.2), new cjs.Rectangle(-346,-380.9,699,681.3), new cjs.Rectangle(-346,-362.2,699,662.7), new cjs.Rectangle(-346,-343.5,699,644), new cjs.Rectangle(-346,-324.6,699,625.1), new cjs.Rectangle(-346,-305.4,699,605.9), new cjs.Rectangle(-346,-286.2,699,586.7), new cjs.Rectangle(-346,-271.2,699,571.7), new cjs.Rectangle(-346,-259.8,699,560.3), new cjs.Rectangle(-346,-252.4,699,552.9), new cjs.Rectangle(-346,-245.2,699,545.7), rect=new cjs.Rectangle(-346,-240.4,699,540.9), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-346,-248.1,699,548.6), new cjs.Rectangle(-346,-262.7,699,563.2), new cjs.Rectangle(-346,-277,699,577.5), new cjs.Rectangle(-346,-291,699,591.5), new cjs.Rectangle(-346,-304.7,699,605.2), new cjs.Rectangle(-346,-318.2,699,618.7), new cjs.Rectangle(-346,-331.4,699,631.9), new cjs.Rectangle(-346,-344.7,699,645.2), new cjs.Rectangle(-346,-348.3,699,648.8), new cjs.Rectangle(-346,-352.3,699,652.8), new cjs.Rectangle(-346,-356,699,656.5), new cjs.Rectangle(-346,-359.9,699,660.3), new cjs.Rectangle(-346,-363.4,699,663.8), new cjs.Rectangle(-346,-367.1,699,667.6), new cjs.Rectangle(-346,-370.9,699,671.3), new cjs.Rectangle(-346,-359.8,699,660.3), new cjs.Rectangle(-346,-348.9,699,649.4), new cjs.Rectangle(-346,-337.7,699,638.2), new cjs.Rectangle(-346,-325.9,699,626.3), new cjs.Rectangle(-346,-326,699,626.5), new cjs.Rectangle(-346,-328.6,699,629.1), new cjs.Rectangle(-346,-331.3,699,631.8), new cjs.Rectangle(-346,-333.5,699,634), new cjs.Rectangle(-346,-335.5,699,636), new cjs.Rectangle(-346,-330.3,699,630.8), new cjs.Rectangle(-346,-325.4,699,625.8), new cjs.Rectangle(-362.6,-320,715.6,620.5), new cjs.Rectangle(-387.7,-314.7,740.8,615.2), new cjs.Rectangle(-412.6,-309,788.2,609.5), new cjs.Rectangle(-437.3,-303.3,836.9,603.8), new cjs.Rectangle(-462,-297.7,885.5,598.2), new cjs.Rectangle(-346,-110.4,699,410.9)];


(lib.animation1_7 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// ложка
	this.instance = new lib.spoon();
	this.instance.setTransform(-193.5,113.4,1,1,-15);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:8.5,x:-161.5,y:-194.5},9).wait(1));

	// сок
	this.instance_1 = new lib.mak3();
	this.instance_1.setTransform(-6.5,-78.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(10));

	// тыква перед
	this.instance_2 = new lib.pumpkin_front_part1();
	this.instance_2.setTransform(-9.5,5.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(10));

	// тыква зад
	this.instance_3 = new lib.pumpkin_back();
	this.instance_3.setTransform(-9.5,5.6);
	this.instance_3.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(10));

	// свеча
	this.instance_4 = new lib.candle2();
	this.instance_4.setTransform(-233.5,38.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(10));

	// нож
	this.instance_5 = new lib.knife();
	this.instance_5.setTransform(153,120.5,1,1,-20.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(10));

	// тыква верх
	this.instance_6 = new lib.pumpkin_front_part2();
	this.instance_6.setTransform(-67.2,-0.8,1,1,-5);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(10));

	// стол
	this.instance_7 = new lib.table_2_img();
	this.instance_7.setTransform(-346,50.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-346,-110.4,699,410.9);
p.frameBounds = [rect, rect, rect, rect, rect, new cjs.Rectangle(-346,-133,699,433.5), new cjs.Rectangle(-346,-164.5,699,465), new cjs.Rectangle(-346,-204.6,699,505.1), new cjs.Rectangle(-346,-244.3,699,544.8), new cjs.Rectangle(-346,-284.2,699,584.7)];


(lib.animation1_5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_119 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(119).call(this.frame_119).wait(1));

	// тыква верх
	this.instance = new lib.pumpkin_front_part2();
	this.instance.setTransform(-10.2,-162.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(91).to({rotation:-20,x:-70.2,y:-219.7},12).to({_off:true},1).wait(16));

	// нож
	this.instance_1 = new lib.knife();
	this.instance_1.setTransform(-289.5,-13.5,1,1,-48.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({rotation:-40.8,x:-228.5,y:-31.5},6).to({x:-145.6,y:-51.5},7).to({y:-34.5},8).to({rotation:-55.8,x:-79.6,y:-61.5},9).to({x:-60,y:-26.5},10).to({rotation:-85.8,x:6,y:-41.5},11).to({rotation:-95.3,x:46,y:-6.5},10).to({rotation:-110.3,x:83,y:-42.5},9).to({x:149,y:-9.5},8).to({x:184,y:-3.5},13).to({rotation:-20.3,x:153,y:120.5},14).to({rotation:-20.3},1).wait(14));

	// Слой 2
	this.instance_2 = new lib.mak3();
	this.instance_2.setTransform(-6.5,-104.5);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(45).to({_off:false},0).to({y:-78.5},29).wait(46));

	// ложка
	this.instance_3 = new lib.spoon();
	this.instance_3.setTransform(-193.5,113.4,1,1,-15);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(120));

	// тыква перед
	this.instance_4 = new lib.pumpkin_front_part1();
	this.instance_4.setTransform(-9.5,5.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(120));

	// тыква зад
	this.instance_5 = new lib.pumpkin_back();
	this.instance_5.setTransform(-9.5,5.6);
	this.instance_5.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(120));

	// свеча
	this.instance_6 = new lib.candle2();
	this.instance_6.setTransform(-233.5,38.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(120));

	// тыква верх
	this.instance_7 = new lib.pumpkin_front_part2();
	this.instance_7.setTransform(-70.2,-219.7,1,1,-20);
	this.instance_7._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(104).to({_off:false},0).to({rotation:-5,x:-67.2,y:-0.8},15).wait(1));

	// стол
	this.instance_8 = new lib.table_2_img();
	this.instance_8.setTransform(-346,50.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(120));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-398.1,-238.2,751.1,538.7);
p.frameBounds = [rect, new cjs.Rectangle(-390,-238.2,743,538.7), new cjs.Rectangle(-381.8,-238.2,734.9,538.7), new cjs.Rectangle(-373.6,-238.2,726.7,538.7), new cjs.Rectangle(-365.3,-238.2,718.4,538.7), new cjs.Rectangle(-356.9,-238.2,710,538.7), new cjs.Rectangle(-348.8,-238.2,701.9,538.7), rect=new cjs.Rectangle(-346,-238.2,699,538.7), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-346,-246.8,699,547.3), new cjs.Rectangle(-346,-255.9,699,556.4), new cjs.Rectangle(-346,-264.4,699,564.8), new cjs.Rectangle(-346,-273.3,699,573.8), new cjs.Rectangle(-346,-282.1,699,582.6), new cjs.Rectangle(-346,-290.3,699,590.8), new cjs.Rectangle(-346,-299,699,599.5), new cjs.Rectangle(-346,-307.5,699,608), new cjs.Rectangle(-346,-315.5,699,616), new cjs.Rectangle(-346,-323.9,699,624.3), new cjs.Rectangle(-346,-332.2,699,632.7), rect=new cjs.Rectangle(-346,-340.4,699,640.8), rect, new cjs.Rectangle(-346,-323.4,699,623.8), new cjs.Rectangle(-346,-306.8,699,607.3), new cjs.Rectangle(-346,-290.2,699,590.7), new cjs.Rectangle(-346,-273.6,699,574.1), new cjs.Rectangle(-346,-256.8,699,557.3), new cjs.Rectangle(-346,-240.1,699,540.6), new cjs.Rectangle(-346,-223.4,699,523.9), new cjs.Rectangle(-346,-206.6,699,507.1), new cjs.Rectangle(-346,-189.7,699,490.2), new cjs.Rectangle(-346,-172.9,699,473.4), new cjs.Rectangle(-346,-156,699,456.5), new cjs.Rectangle(-346,-139.2,699,439.7), new cjs.Rectangle(-346,-122.2,699,422.7), rect=new cjs.Rectangle(-346,-110.4,699,410.9), rect];


(lib.animation1_3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// нож
	this.instance = new lib.knife();
	this.instance.setTransform(123.5,132.4,1,1,-9.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:-48.5,x:-289.5,y:-13.5},9).wait(1));

	// ложка
	this.instance_1 = new lib.spoon();
	this.instance_1.setTransform(-193.5,113.4,1,1,-15);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(10));

	// тыква перед
	this.instance_2 = new lib.pumpkin_front_part1();
	this.instance_2.setTransform(-9.5,5.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(10));

	// тыква верх
	this.instance_3 = new lib.pumpkin_front_part2();
	this.instance_3.setTransform(-10.2,-162.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(10));

	// тыква зад
	this.instance_4 = new lib.pumpkin_back();
	this.instance_4.setTransform(-9.5,5.6);
	this.instance_4.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(10));

	// свеча
	this.instance_5 = new lib.candle2();
	this.instance_5.setTransform(-233.5,38.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(10));

	// стол
	this.instance_6 = new lib.table_2_img();
	this.instance_6.setTransform(-346,50.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-346,-238.2,699,538.7);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-358.8,-238.2,711.8,538.7), new cjs.Rectangle(-398.1,-238.2,751.1,538.7)];


(lib.animation1_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 4
	this.instance = new lib.pum0();
	this.instance.setTransform(-128.5,-63.1,0.765,0.765);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 3
	this.instance_1 = new lib.table_1_img();
	this.instance_1.setTransform(-339.5,14.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 2
	this.instance_2 = new lib.harley_0_mc();
	this.instance_2.setTransform(223,23.4,1,1,0,0,0,0,-52.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 6
	this.instance_3 = new lib.room_deco1_img();
	this.instance_3.setTransform(-398.5,-299.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 1
	this.instance_4 = new lib.background_1_img();
	this.instance_4.setTransform(-600,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-300,1200,600.5);
p.frameBounds = [rect];


(lib.animation_title_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// title
	this.instance = new lib.title_mc();
	this.instance.setTransform(-0.5,-0.5,1,1,0,0,0,-0.5,-0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.bg_title_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-113,400,225);
p.frameBounds = [rect];


(lib.animation_location_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_14 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(14).call(this.frame_14).wait(1));

	// animation
	this.instance = new lib.location_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).to({alpha:0.012},14).wait(1));

	// graph
	this.instance_1 = new lib.location_1_4_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(15));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-140,280,280);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation_location_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_14 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(14).call(this.frame_14).wait(1));

	// animation
	this.instance = new lib.location_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).to({alpha:0.012},14).wait(1));

	// graph
	this.instance_1 = new lib.location_1_3_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(15));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-140,280,280);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation_location_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_14 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(14).call(this.frame_14).wait(1));

	// animation
	this.instance = new lib.location_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).to({alpha:0.012},14).wait(1));

	// graph
	this.instance_1 = new lib.location_1_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(15));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-140,280,280);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation_location_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_14 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(14).call(this.frame_14).wait(1));

	// animation
	this.instance = new lib.location_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).to({alpha:0.012},14).wait(1));

	// graph
	this.instance_1 = new lib.location_1_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(15));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-140,280,280);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation_for_pointer_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.animation_for_pointer_2_mc();
	this.instance.setTransform(0,0,0.111,0.111);
	this.instance.alpha = 0.012;
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(4).to({_off:false},0).to({scaleX:0.22,scaleY:0.22,alpha:0.898},5).to({scaleX:0.89,scaleY:0.89,alpha:0.012},15).to({_off:true},1).wait(35));

	// animation
	this.instance_1 = new lib.animation_for_pointer_2_mc();
	this.instance_1.setTransform(0,0,0.111,0.111);
	this.instance_1.alpha = 0.012;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(9).to({_off:false},0).to({scaleX:0.22,scaleY:0.22,alpha:0.898},5).to({scaleX:0.89,scaleY:0.89,alpha:0.012},15).to({_off:true},1).wait(30));

	// animation
	this.instance_2 = new lib.animation_for_pointer_2_mc();
	this.instance_2.setTransform(0,0,0.111,0.111);
	this.instance_2.alpha = 0.012;
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(14).to({_off:false},0).to({scaleX:0.22,scaleY:0.22,alpha:0.898},5).to({scaleX:0.89,scaleY:0.89,alpha:0.012},15).to({_off:true},1).wait(25));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = null;
p.frameBounds = [rect, rect, rect, rect, new cjs.Rectangle(-10,-10,20,20), new cjs.Rectangle(-11.9,-11.9,24,24), new cjs.Rectangle(-13.9,-13.9,28,28), new cjs.Rectangle(-15.9,-15.9,32,32), new cjs.Rectangle(-17.9,-17.9,36,36), new cjs.Rectangle(-20,-20,40,40), new cjs.Rectangle(-23.9,-23.9,48,48), new cjs.Rectangle(-27.9,-27.9,56,56), new cjs.Rectangle(-31.9,-31.9,64,64), new cjs.Rectangle(-35.9,-35.9,72,72), new cjs.Rectangle(-39.9,-39.9,80,80), new cjs.Rectangle(-43.9,-43.9,88,88), new cjs.Rectangle(-47.9,-47.9,96,96), new cjs.Rectangle(-51.9,-51.9,104,104), new cjs.Rectangle(-55.9,-55.9,112,112), new cjs.Rectangle(-59.9,-59.9,120,120), new cjs.Rectangle(-63.9,-63.9,128,128), new cjs.Rectangle(-67.9,-67.9,136,136), new cjs.Rectangle(-71.9,-71.9,144,144), new cjs.Rectangle(-75.9,-75.9,152,152), new cjs.Rectangle(-80,-80,160,160), new cjs.Rectangle(-63.9,-63.9,128,128), new cjs.Rectangle(-67.9,-67.9,136,136), new cjs.Rectangle(-71.9,-71.9,144,144), new cjs.Rectangle(-75.9,-75.9,152,152), new cjs.Rectangle(-80,-80,160,160), new cjs.Rectangle(-63.9,-63.9,128,128), new cjs.Rectangle(-67.9,-67.9,136,136), new cjs.Rectangle(-71.9,-71.9,144,144), new cjs.Rectangle(-75.9,-75.9,152,152), new cjs.Rectangle(-80,-80,160,160), rect=null, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation_for_pointer_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.animation_for_pointer_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = null;
p.frameBounds = [rect];


(lib.curtain_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{mid:22,end:59});

	// timeline functions:
	this.frame_59 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(59).call(this.frame_59).wait(1));

	// logo
	this.instance = new lib.curtain_4_mc();
	this.instance.setTransform(600,300);
	this.instance.alpha = 0.012;
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(14).to({_off:false},0).wait(1).to({alpha:0.211},0).wait(1).to({alpha:0.406},0).wait(1).to({alpha:0.605},0).wait(1).to({alpha:0.801},0).wait(1).to({alpha:1},0).wait(10).to({alpha:0.91},0).wait(1).to({alpha:0.82},0).wait(1).to({alpha:0.73},0).wait(1).to({alpha:0.641},0).wait(1).to({alpha:0.551},0).wait(1).to({alpha:0.461},0).wait(1).to({alpha:0.371},0).wait(1).to({alpha:0.281},0).wait(1).to({alpha:0.191},0).wait(1).to({alpha:0.102},0).wait(1).to({alpha:0.012},0).to({_off:true},1).wait(20));

	// curtain_1
	this.instance_1 = new lib.curtain_1_mc();
	this.instance_1.setTransform(-1000,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(2).to({x:-944.4},0).wait(1).to({x:-888.9},0).wait(1).to({x:-833.3},0).wait(1).to({x:-777.7},0).wait(1).to({x:-722.2},0).wait(1).to({x:-666.6},0).wait(1).to({x:-611.1},0).wait(1).to({x:-555.5},0).wait(1).to({x:-500},0).wait(1).to({x:-444.4},0).wait(1).to({x:-388.9},0).wait(1).to({x:-333.3},0).wait(1).to({x:-277.7},0).wait(1).to({x:-222.2},0).wait(1).to({x:-166.6},0).wait(1).to({x:-111.1},0).wait(1).to({x:-55.5},0).wait(1).to({x:0},0).wait(10).to({x:-33.3},0).wait(1).to({x:-66.6},0).wait(1).to({x:-100},0).wait(1).to({x:-133.3},0).wait(1).to({x:-166.6},0).wait(1).to({x:-200},0).wait(1).to({x:-233.3},0).wait(1).to({x:-266.6},0).wait(1).to({x:-300},0).wait(1).to({x:-333.3},0).wait(1).to({x:-366.6},0).wait(1).to({x:-400},0).wait(1).to({x:-433.3},0).wait(1).to({x:-466.6},0).wait(1).to({x:-500},0).wait(1).to({x:-533.3},0).wait(1).to({x:-566.6},0).wait(1).to({x:-600},0).wait(1).to({x:-633.3},0).wait(1).to({x:-666.6},0).wait(1).to({x:-700},0).wait(1).to({x:-733.3},0).wait(1).to({x:-766.6},0).wait(1).to({x:-800},0).wait(1).to({x:-833.3},0).wait(1).to({x:-866.6},0).wait(1).to({x:-900},0).wait(1).to({x:-933.3},0).wait(1).to({x:-966.6},0).wait(1).to({x:-1000},0).wait(2));

	// curtain_2
	this.instance_2 = new lib.curtain_2_mc();
	this.instance_2.setTransform(1000,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(2).to({x:944.5},0).wait(1).to({x:888.9},0).wait(1).to({x:833.4},0).wait(1).to({x:777.8},0).wait(1).to({x:722.2},0).wait(1).to({x:666.7},0).wait(1).to({x:611.1},0).wait(1).to({x:555.6},0).wait(1).to({x:500},0).wait(1).to({x:444.5},0).wait(1).to({x:388.9},0).wait(1).to({x:333.4},0).wait(1).to({x:277.8},0).wait(1).to({x:222.3},0).wait(1).to({x:166.7},0).wait(1).to({x:111.1},0).wait(1).to({x:55.6},0).wait(1).to({x:0},0).wait(10).to({x:33.4},0).wait(1).to({x:66.7},0).wait(1).to({x:100},0).wait(1).to({x:133.4},0).wait(1).to({x:166.7},0).wait(1).to({x:200},0).wait(1).to({x:233.4},0).wait(1).to({x:266.7},0).wait(1).to({x:300},0).wait(1).to({x:333.4},0).wait(1).to({x:366.7},0).wait(1).to({x:400},0).wait(1).to({x:433.4},0).wait(1).to({x:466.7},0).wait(1).to({x:500},0).wait(1).to({x:533.4},0).wait(1).to({x:566.7},0).wait(1).to({x:600},0).wait(1).to({x:633.4},0).wait(1).to({x:666.7},0).wait(1).to({x:700},0).wait(1).to({x:733.4},0).wait(1).to({x:766.7},0).wait(1).to({x:800},0).wait(1).to({x:833.4},0).wait(1).to({x:866.7},0).wait(1).to({x:900},0).wait(1).to({x:933.4},0).wait(1).to({x:966.7},0).wait(1).to({x:1000},0).wait(2));

	// bg
	this.instance_3 = new lib.curtain_3_mc();
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(19).to({_off:false},0).wait(9).to({_off:true},1).wait(31));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-1000,0,3200,600);
p.frameBounds = [rect, rect, new cjs.Rectangle(-944.4,0,3088.9,600), new cjs.Rectangle(-888.9,0,2977.8,600), new cjs.Rectangle(-833.3,0,2866.7,600), new cjs.Rectangle(-777.7,0,2755.5,600), new cjs.Rectangle(-722.2,0,2644.4,600), new cjs.Rectangle(-666.6,0,2533.3,600), new cjs.Rectangle(-611.1,0,2422.2,600), new cjs.Rectangle(-555.5,0,2311.1,600), new cjs.Rectangle(-500,0,2200,600), new cjs.Rectangle(-444.4,0,2088.9,600), new cjs.Rectangle(-388.9,0,1977.8,600), new cjs.Rectangle(-333.3,0,1866.7,600), new cjs.Rectangle(-277.7,0,1755.5,600), new cjs.Rectangle(-222.2,0,1644.5,600), new cjs.Rectangle(-166.6,0,1533.3,600), new cjs.Rectangle(-111.1,0,1422.2,600), new cjs.Rectangle(-55.5,0,1311.1,600), rect=new cjs.Rectangle(0,0,1200,600), rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-33.3,0,1266.7,600), new cjs.Rectangle(-66.6,0,1333.3,600), new cjs.Rectangle(-100,0,1400,600), new cjs.Rectangle(-133.3,0,1466.7,600), new cjs.Rectangle(-166.6,0,1533.3,600), new cjs.Rectangle(-200,0,1600,600), new cjs.Rectangle(-233.3,0,1666.7,600), new cjs.Rectangle(-266.6,0,1733.3,600), new cjs.Rectangle(-300,0,1800,600), new cjs.Rectangle(-333.3,0,1866.7,600), new cjs.Rectangle(-366.6,0,1933.3,600), new cjs.Rectangle(-400,0,2000,600), new cjs.Rectangle(-433.3,0,2066.7,600), new cjs.Rectangle(-466.6,0,2133.3,600), new cjs.Rectangle(-500,0,2200,600), new cjs.Rectangle(-533.3,0,2266.7,600), new cjs.Rectangle(-566.6,0,2333.3,600), new cjs.Rectangle(-600,0,2400,600), new cjs.Rectangle(-633.3,0,2466.7,600), new cjs.Rectangle(-666.6,0,2533.3,600), new cjs.Rectangle(-700,0,2600,600), new cjs.Rectangle(-733.3,0,2666.7,600), new cjs.Rectangle(-766.6,0,2733.3,600), new cjs.Rectangle(-800,0,2800,600), new cjs.Rectangle(-833.3,0,2866.7,600), new cjs.Rectangle(-866.6,0,2933.3,600), new cjs.Rectangle(-900,0,3000,600), new cjs.Rectangle(-933.3,0,3066.7,600), new cjs.Rectangle(-966.6,0,3133.3,600), rect=new cjs.Rectangle(-1000,0,3200,600), rect];


(lib.copyright_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// animation
	this.instance = new lib.copyright_3_mc();
	this.instance.setTransform(200,200,0.6,0.6);
	this.instance.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1,scaleY:1,x:0,y:0,alpha:1},9,cjs.Ease.get(-1)).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(50,110,300,180);
p.frameBounds = [rect, new cjs.Rectangle(46.3,106.8,302.5,181.5), new cjs.Rectangle(35.2,97.1,309.9,186), new cjs.Rectangle(16.7,81.1,322.2,193.4), new cjs.Rectangle(-9.3,58.6,339.5,203.7), new cjs.Rectangle(-42.6,29.7,361.7,217.1), new cjs.Rectangle(-83.3,-5.5,388.9,233.4), new cjs.Rectangle(-131.4,-47.2,421,252.6), new cjs.Rectangle(-187,-95.4,458,274.8), new cjs.Rectangle(-250,-150,500,300)];


(lib.radio_button_1_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.radio_button_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// text
	this.instance = new lib.title_filter_3_mc();
	this.instance.setTransform(15.5,-20,1,1,0,0,0,0.5,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A3aDHIAAmNMAu1AAAIAAGNg");
	this.shape.setTransform(130,0);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,300,40);
p.frameBounds = [rect];


(lib.radio_button_1_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.radio_button_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// text
	this.instance = new lib.title_filter_2_mc();
	this.instance.setTransform(15.5,-20,1,1,0,0,0,0.5,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A3aDHIAAmNMAu1AAAIAAGNg");
	this.shape.setTransform(130,0);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,300,40.5);
p.frameBounds = [rect];


(lib.radio_button_1_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.radio_button_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// text
	this.instance = new lib.title_filter_1_mc();
	this.instance.setTransform(15.5,-20,1,1,0,0,0,0.5,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A3aDHIAAmNMAu1AAAIAAGNg");
	this.shape.setTransform(130,0);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,300,40);
p.frameBounds = [rect];


(lib.radio_button_1_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.radio_button_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// text
	this.instance = new lib.title_filter_0_mc();
	this.instance.setTransform(15.5,-20,1,1,0,0,0,0.5,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A3aDHIAAmNMAu1AAAIAAGNg");
	this.shape.setTransform(130,0);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,300,40);
p.frameBounds = [rect];


(lib.output_numbers_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// chars
	this.char_2 = new lib.output_numbers_3_mc();
	this.char_2.setTransform(26,0);

	this.char_1 = new lib.output_numbers_3_mc();

	this.char_0 = new lib.output_numbers_3_mc();
	this.char_0.setTransform(-26,0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.char_0},{t:this.char_1},{t:this.char_2}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-46,-20,92,40);
p.frameBounds = [rect];


(lib.output_numbers_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		* @author edapskov
		* @copyright 2017 edapskov v 3.0
		*/
		createjs.EventDispatcher.initialize(this);
		/*
		
		*/
		this.gotoAndStop(0);
		this.chars_mc.gotoAndStop(0);
		/*
		
		*/
		var _INTERVAL = 100;
		/*
		
		*/
		var _that = this;
		var _value_num = 0;
		var _value_str = "0";
		var _startValue_num = 0;
		var _finalValue_num = 0;
		var _duration_num = 0;
		var _partValue_num = 0;
		var _maxChars_num = Number(this.chars_mc.numChildren);
		var _idInterval;
		/*
		
		*/
		_updateValueFunc();
		/*
		
		*/
		this.setValueFunc = function(value_num)
		{
			/*
			
			*/
			if(value_num === undefined)
			{
				value_num = 0;
			}
			else
			{
				value_num = Number(value_num);
			}
			/*
			
			*/
			_value_num = value_num;
			/*
			
			*/
			_updateValueFunc();
		}
		/*
		
		*/
		this.setAnimatedValueFunc = function(startValue_num, finalValue_num, duration_num, delay_num)
		{
			/*
			
			*/
			if(startValue_num === undefined)
			{
				startValue_num = 0;
			}
			else
			{
				startValue_num = Number(startValue_num);
			}
			/*
			
			*/
			if(finalValue_num === undefined)
			{
				finalValue_num = 0;
			}
			else
			{
				finalValue_num = Number(finalValue_num);
			}
			/*
			
			*/
			if(duration_num === undefined)
			{
				duration_num = 1;
			}
			else
			{
				duration_num = Number(duration_num);
			}
			/*
			
			*/
			if(delay_num === undefined)
			{
				delay_num = 0;
			}
			else
			{
				delay_num = Number(delay_num);
			}
			/*
			
			*/
			_value_num = startValue_num;
			_startValue_num = startValue_num;
			_finalValue_num = finalValue_num;
			_duration_num = duration_num;
			/*
			
			*/
			if(delay_num > 0)
			{
				setTimeout(_onStartIntervalFunc, delay_num * 1000);
			}
			else
			{
				_onStartIntervalFunc();
			}
		}
		/*
		
		*/
		function _onStartIntervalFunc()
		{
			var tick_num = (_duration_num * 1000) / _INTERVAL;
			_partValue_num = Math.ceil((_finalValue_num - _startValue_num) / tick_num);
			_idInterval = setInterval(_onTickIntervalFunc, _INTERVAL);
		}
		/*
		
		*/
		function _onTickIntervalFunc()
		{
			/*
			
			*/
			_value_num += _partValue_num;
			/*
			
			*/
			if(_value_num > _finalValue_num)
			{
				/*
				
				*/
				_value_num = _finalValue_num;
				/*
				
				*/
				clearInterval(_idInterval);
				/*
				
				*/
				var user_event = new createjs.Event("completed_animation");
				user_event.numberValue = _value_num;
				_that.dispatchEvent(user_event);
			}
			/*
			
			*/
			_updateValueFunc();
		}
		/*
		
		*/
		function _updateValueFunc()
		{
			/*
			
			*/
			_value_str = _value_num.toString();
			_value_str = String(_value_str).trim();
			/*
			
			*/
			if(_value_str.length > _maxChars_num)
			{
				_value_str = _value_str.substr(0, _maxChars_num);
			}
			/*
			
			*/
			var i = _maxChars_num - 1;
			var j = _value_str.length - 1;
			var char_mc;
			while(i >= 0)
			{
				/*
				
				*/
				if(_that.chars_mc["char_" + i])
				{
					/*
					
					*/
					char_mc = _that.chars_mc["char_" + i];
					char_mc.name = "char_" + i;
					/*
					
					*/
					if(j >= 0)
					{
						char_mc.visible = true;
						char_mc.gotoAndStop(parseInt(_value_str.charAt(j)));
					}
					else
					{
						char_mc.visible = false;
						char_mc.gotoAndStop(0);
					}
				}
				/*
				
				*/
				i--;
				j--;
			}
		}
		/*
		
		*/
		function _getNumberValueFunc()
		{
			/*
			
			*/
			var result_num = parseInt(_value_str);
			/*
			
			*/
			if(isNaN(result_num))
			{
				result_num = 0;
			}
			/*
			
			*/
			return result_num;
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// text
	this.chars_mc = new lib.output_numbers_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.chars_mc).wait(1));

	// bg
	this.instance = new lib.indicator_part_5_mc();
	this.instance.setTransform(60,0,0.899,0.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-46,-20,124,40);
p.frameBounds = [rect];


(lib.gravity_explosion_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// container
	this.example_mc = new lib.ParticleGravityExplosionMC();

	this.timeline.addTween(cjs.Tween.get(this.example_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-18,-18,36,36);
p.frameBounds = [rect];


(lib.explosion_1_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		* @author edapskov
		* @copyright 2018 edapskov v 1.0
		*/
		this.gotoAndStop(0);
		this.mouseEnabled = false;
		this.mouseChildren = false;
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.explosion_0_1_mc();
	this.body_mc.setTransform(0,0,2.857,2.857);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-100,-92.8,200,185.7);
p.frameBounds = [rect];


(lib.TrackMove = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_29 = function() {
		this.parent.removeChild(this);
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(29).call(this.frame_29).wait(1));

	// animation
	this.instance = new lib.track_move_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.5,scaleY:0.5},29).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-50,100,100);
p.frameBounds = [rect, new cjs.Rectangle(-49.1,-49.1,98.3,98.3), new cjs.Rectangle(-48.2,-48.2,96.6,96.6), new cjs.Rectangle(-47.4,-47.4,94.9,94.9), new cjs.Rectangle(-46.5,-46.5,93.1,93.1), new cjs.Rectangle(-45.6,-45.6,91.4,91.4), new cjs.Rectangle(-44.8,-44.8,89.7,89.7), new cjs.Rectangle(-43.9,-43.9,88,88), new cjs.Rectangle(-43.1,-43.1,86.2,86.2), new cjs.Rectangle(-42.2,-42.2,84.5,84.5), new cjs.Rectangle(-41.3,-41.3,82.8,82.8), new cjs.Rectangle(-40.5,-40.5,81.1,81.1), new cjs.Rectangle(-39.6,-39.6,79.3,79.3), new cjs.Rectangle(-38.7,-38.7,77.6,77.6), new cjs.Rectangle(-37.9,-37.9,75.9,75.9), new cjs.Rectangle(-37,-37,74.2,74.2), new cjs.Rectangle(-36.2,-36.2,72.4,72.4), new cjs.Rectangle(-35.3,-35.3,70.7,70.7), new cjs.Rectangle(-34.4,-34.4,69,69), new cjs.Rectangle(-33.6,-33.6,67.3,67.3), new cjs.Rectangle(-32.7,-32.7,65.5,65.5), new cjs.Rectangle(-31.8,-31.8,63.8,63.8), new cjs.Rectangle(-31,-31,62.1,62.1), new cjs.Rectangle(-30.1,-30.1,60.4,60.4), new cjs.Rectangle(-29.3,-29.3,58.6,58.6), new cjs.Rectangle(-28.4,-28.4,56.9,56.9), new cjs.Rectangle(-27.5,-27.5,55.2,55.2), new cjs.Rectangle(-26.7,-26.7,53.5,53.5), new cjs.Rectangle(-25.8,-25.8,51.7,51.7), new cjs.Rectangle(-25,-25,50,50)];


(lib.sound_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.sound_4_mc();
	this.instance.setTransform(7,0,0.4,0.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// graph
	this.instance_1 = new lib.sound_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.sound_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.sound_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(29).to({rotation:-10},5).to({rotation:10},10).to({rotation:0},5).wait(51));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-62,-62,124.1,124.1), new cjs.Rectangle(-64,-64,128.1,128.1), new cjs.Rectangle(-65.9,-65.9,131.9,131.9), new cjs.Rectangle(-67.7,-67.7,135.5,135.5), new cjs.Rectangle(-69.5,-69.5,139,139), new cjs.Rectangle(-67.7,-67.7,135.5,135.5), new cjs.Rectangle(-65.9,-65.9,131.9,131.9), new cjs.Rectangle(-64,-64,128.1,128.1), new cjs.Rectangle(-62,-62,124.1,124.1), new cjs.Rectangle(-59.9,-59.9,120,120), new cjs.Rectangle(-62,-62,124.1,124.1), new cjs.Rectangle(-64,-64,128.1,128.1), new cjs.Rectangle(-65.9,-65.9,131.9,131.9), new cjs.Rectangle(-67.7,-67.7,135.5,135.5), new cjs.Rectangle(-69.5,-69.5,139,139), new cjs.Rectangle(-67.7,-67.7,135.5,135.5), new cjs.Rectangle(-65.9,-65.9,131.9,131.9), new cjs.Rectangle(-64,-64,128.1,128.1), new cjs.Rectangle(-62,-62,124.1,124.1), rect=new cjs.Rectangle(-60,-60,120,120), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.sound_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.sound_3_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(29).to({rotation:-10},5).to({rotation:10},10).to({rotation:0},5).wait(51));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-62,-62,124.1,124.1), new cjs.Rectangle(-64,-64,128.1,128.1), new cjs.Rectangle(-65.9,-65.9,131.9,131.9), new cjs.Rectangle(-67.7,-67.7,135.5,135.5), new cjs.Rectangle(-69.5,-69.5,139,139), new cjs.Rectangle(-67.7,-67.7,135.5,135.5), new cjs.Rectangle(-65.9,-65.9,131.9,131.9), new cjs.Rectangle(-64,-64,128.1,128.1), new cjs.Rectangle(-62,-62,124.1,124.1), new cjs.Rectangle(-59.9,-59.9,120,120), new cjs.Rectangle(-62,-62,124.1,124.1), new cjs.Rectangle(-64,-64,128.1,128.1), new cjs.Rectangle(-65.9,-65.9,131.9,131.9), new cjs.Rectangle(-67.7,-67.7,135.5,135.5), new cjs.Rectangle(-69.5,-69.5,139,139), new cjs.Rectangle(-67.7,-67.7,135.5,135.5), new cjs.Rectangle(-65.9,-65.9,131.9,131.9), new cjs.Rectangle(-64,-64,128.1,128.1), new cjs.Rectangle(-62,-62,124.1,124.1), rect=new cjs.Rectangle(-60,-60,120,120), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.remove_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.remove_1_mc();
	this.instance.setTransform(0,0,0.875,0.875);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:1,scaleY:1},0).wait(1).to({scaleX:0.88,scaleY:0.88,alpha:0.801},0).wait(1).to({scaleX:1,scaleY:1,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-35,-35,70,70);
p.frameBounds = [rect, new cjs.Rectangle(-40,-40,80,80), new cjs.Rectangle(-35,-35,70,70), new cjs.Rectangle(-40,-40,80,80)];


(lib.play_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// icon
	this.instance = new lib.play_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(59).to({x:5},5).to({x:-5},10).to({x:0},5).wait(1));

	// bg
	this.instance_1 = new lib.bg_large_buttons_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(59).to({scaleX:1.05,scaleY:1.05},5).to({scaleX:1,scaleY:1},10).wait(6));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-96,-96,192,192), new cjs.Rectangle(-96.9,-96.9,194,194), new cjs.Rectangle(-97.9,-97.9,196,196), new cjs.Rectangle(-98.9,-98.9,198,198), new cjs.Rectangle(-100,-100,200,200), new cjs.Rectangle(-99.4,-99.4,199,199), new cjs.Rectangle(-98.9,-98.9,198,198), new cjs.Rectangle(-98.4,-98.4,197,197), new cjs.Rectangle(-97.9,-97.9,196,196), new cjs.Rectangle(-97.4,-97.4,195,195), new cjs.Rectangle(-96.9,-96.9,194,194), new cjs.Rectangle(-97,-96.4,193.6,193), new cjs.Rectangle(-98,-95.9,194.1,192), new cjs.Rectangle(-99,-95.4,194.6,191), new cjs.Rectangle(-100,-95,195,190), new cjs.Rectangle(-99,-95,194,190), new cjs.Rectangle(-98,-95,193,190), new cjs.Rectangle(-97,-95,192,190), new cjs.Rectangle(-96,-95,191,190), new cjs.Rectangle(-95,-95,190,190)];


(lib.photo_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// icon
	this.instance = new lib.photo_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.bg_large_buttons_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect];


(lib.next_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// icon
	this.instance = new lib.next_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(29).to({scaleX:1.05,scaleY:1.05},5).to({scaleX:1,scaleY:1},10).wait(6));

	// bg
	this.instance_1 = new lib.bg_large_buttons_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(34).to({scaleX:1.05,scaleY:1.05},5).to({scaleX:1,scaleY:1},10).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-96,-96,192,192), new cjs.Rectangle(-96.9,-96.9,194,194), new cjs.Rectangle(-97.9,-97.9,196,196), new cjs.Rectangle(-98.9,-98.9,198,198), new cjs.Rectangle(-100,-100,200,200), new cjs.Rectangle(-99.4,-99.4,199,199), new cjs.Rectangle(-98.9,-98.9,198,198), new cjs.Rectangle(-98.4,-98.4,197,197), new cjs.Rectangle(-98.9,-98.9,198,198), new cjs.Rectangle(-100,-100,200,200), new cjs.Rectangle(-99.4,-99.4,199,199), new cjs.Rectangle(-98.9,-98.9,198,198), new cjs.Rectangle(-98.4,-98.4,197,197), new cjs.Rectangle(-97.9,-97.9,196,196), new cjs.Rectangle(-97.4,-97.4,195,195), new cjs.Rectangle(-96.9,-96.9,194,194), new cjs.Rectangle(-96.4,-96.4,193,193), new cjs.Rectangle(-95.9,-95.9,192,192), new cjs.Rectangle(-95.4,-95.4,191,191), new cjs.Rectangle(-95,-95,190,190)];


(lib.more_games_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.more_games_7_mc();
	this.instance.setTransform(97.9,45,2.363,2.363,0,0,0,3.5,3.9);

	this.instance_1 = new lib.more_games_7_mc();
	this.instance_1.setTransform(127.2,56.6,1.553,1.553,0,0,0,3.5,3.9);

	this.instance_2 = new lib.more_games_7_mc();
	this.instance_2.setTransform(117.9,50.5,2.363,2.363,0,0,0,3.5,3.9);

	this.instance_3 = new lib.more_games_7_mc();
	this.instance_3.setTransform(26.9,80,2.363,2.363,0,0,0,3.5,3.9);

	this.instance_4 = new lib.more_games_7_mc();
	this.instance_4.setTransform(56.4,108.1,2.363,2.363,0,0,0,3.5,3.9);

	this.instance_5 = new lib.more_games_7_mc();
	this.instance_5.setTransform(71.4,113.1,2.363,2.363,0,0,0,3.5,3.9);

	this.instance_6 = new lib.more_games_11_mc();
	this.instance_6.setTransform(94.6,90.6,0.964,0.964,-15,0,0,22.1,10);

	this.instance_7 = new lib.more_games_13_mc();
	this.instance_7.setTransform(16,64.1,0.987,0.987,60,0,0,11.8,12);

	this.instance_8 = new lib.more_games_13_mc();
	this.instance_8.setTransform(64,100.6,1.051,1.051,0,0,0,11.9,11.9);

	this.instance_9 = new lib.more_games_12_img();
	this.instance_9.setTransform(10.7,37.7);

	this.instance_10 = new lib.more_games_14_mc();
	this.instance_10.setTransform(82,109.1,0.929,0.929,180,0,0,8.3,13.3);

	this.instance_11 = new lib.more_games_9_mc();
	this.instance_11.setTransform(79.8,80.3,1,1,0,0,0,41.1,30);

	this.instance_12 = new lib.more_games_15_mc();
	this.instance_12.setTransform(81.5,45.2,2.743,2.743,0,0,0,3.8,3.8);

	this.instance_13 = new lib.more_games_14_mc();
	this.instance_13.setTransform(53.4,48.6,1.196,1.196,150,0,0,8.3,13.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	// Слой 3
	this.instance_14 = new lib.more_games_11_img();
	this.instance_14.setTransform(95,33.3,0.897,0.897,-30);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(1));

	// Слой 2
	this.instance_15 = new lib.more_games_4_img();
	this.instance_15.setTransform(26.4,5.4,0.339,0.339,-15);

	this.instance_16 = new lib.more_games_5_img();
	this.instance_16.setTransform(98.4,5.1,0.239,0.239,30);

	this.instance_17 = new lib.more_games_2_img();
	this.instance_17.setTransform(107,0,0.529,0.529,15);

	this.instance_18 = new lib.more_games_3_img();
	this.instance_18.setTransform(44.2,4.7,0.316,0.316);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,150.7,122.4);
p.frameBounds = [rect];


(lib.more_games_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.more_games_12_mc();
	this.instance.setTransform(-4.8,-46.8,0.322,0.322,0,0,0,25,25);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(41).to({_off:false},0).to({regX:24.9,regY:24.9,scaleX:0.91,scaleY:0.91,y:-46.9},3).to({regX:25,regY:25,scaleX:0.32,scaleY:0.32,y:-46.8},4).to({_off:true},1).wait(17).to({_off:false},0).to({regX:24.9,regY:24.9,scaleX:0.91,scaleY:0.91,y:-46.9},3).to({regX:25,regY:25,scaleX:0.32,scaleY:0.32,y:-46.8},4).to({_off:true},1).wait(32));

	// animation
	this.instance_1 = new lib.more_games_12_mc();
	this.instance_1.setTransform(-4.8,25.2,0.322,0.322,0,0,0,25,25);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(36).to({_off:false},0).to({regX:24.9,regY:24.9,scaleX:0.91,scaleY:0.91,y:25.1},3).to({regX:25,regY:25,scaleX:0.32,scaleY:0.32,y:25.2},4).to({_off:true},1).wait(17).to({_off:false},0).to({regX:24.9,regY:24.9,scaleX:0.91,scaleY:0.91,y:25.1},3).to({regX:25,regY:25,scaleX:0.32,scaleY:0.32,y:25.2},4).to({_off:true},1).wait(37));

	// animation
	this.instance_2 = new lib.more_games_12_mc();
	this.instance_2.setTransform(-45.1,-28.6,0.418,0.418,0,0,0,25,25);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(32).to({_off:false},0).to({regX:24.9,scaleX:1.18,scaleY:1.18},3).to({regX:25,scaleX:0.42,scaleY:0.42},4).to({_off:true},1).wait(17).to({_off:false},0).to({regX:24.9,scaleX:1.18,scaleY:1.18},3).to({regX:25,scaleX:0.42,scaleY:0.42},4).to({_off:true},1).wait(41));

	// animation
	this.instance_3 = new lib.more_games_12_mc();
	this.instance_3.setTransform(17.9,11.3,0.418,0.418,0,0,0,25,25);
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(25).to({_off:false},0).to({regX:24.9,scaleX:1.18,scaleY:1.18},3).to({regX:25,scaleX:0.42,scaleY:0.42},4).to({_off:true},1).wait(17).to({_off:false},0).to({regX:24.9,scaleX:1.18,scaleY:1.18},3).to({regX:25,scaleX:0.42,scaleY:0.42},4).to({_off:true},1).wait(48));

	// animation
	this.instance_4 = new lib.more_games_8_mc();
	this.instance_4.setTransform(38.3,-2.7,1,1,-105,0,0,24.9,33.9);
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(19).to({_off:false},0).to({rotation:0,x:62.7,y:23.2},11,cjs.Ease.get(1)).wait(54).to({scaleX:0.69,scaleY:0.69,rotation:-105,x:34.8,y:7.2},12,cjs.Ease.get(-1)).to({_off:true},2).wait(8));

	// animation
	this.instance_5 = new lib.more_games_5_mc();
	this.instance_5.setTransform(0.2,-6.5,1.074,0.924,0,0,0,67.1,57.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(9).to({regX:67.2,scaleX:0.96,scaleY:0.83,y:-5},4,cjs.Ease.get(-1)).to({scaleX:1,scaleY:0.57,y:-25.8},2).to({regX:67.1,scaleX:1.07,scaleY:0.07,y:-58.5},4).to({_off:true},1).wait(72).to({_off:false},0).to({scaleY:0.92,y:-6.5},7).to({y:-4.5},2).to({y:-6.5},2).wait(3));

	// animation
	this.instance_6 = new lib.more_games_3_mc();
	this.instance_6.setTransform(0.3,21.9,1.074,1.074,0,0,0,67.2,47.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(9).to({scaleX:0.96,scaleY:0.96,x:0.2,y:20.3},4,cjs.Ease.get(-1)).to({scaleX:1.07,scaleY:1.07,x:0.3,y:21.9},4,cjs.Ease.get(1)).wait(82).to({y:23.9},2).to({y:21.9},2).wait(3));

	// animation
	this.instance_7 = new lib.more_games_4_mc();
	this.instance_7.setTransform(3,2.2,0.815,0.685,0,0,0,75.3,61.2);
	this.instance_7._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(13).to({_off:false},0).to({scaleX:1,scaleY:0.84,x:3.5,y:-3.3},6).to({scaleY:1.09,y:-18.8},6,cjs.Ease.get(1)).to({scaleY:1,y:-13.3},2).wait(58).to({scaleY:0.88,y:-5.7},6).to({regX:75.4,scaleX:0.91,scaleY:0.79,y:1.4},7).to({_off:true},1).wait(7));

	// animation
	this.instance_8 = new lib.more_games_2_mc();
	this.instance_8.setTransform(0.3,6.9,1.074,1.074,0,0,0,67.2,61.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(9).to({scaleX:0.96,scaleY:0.96,x:0.2},4,cjs.Ease.get(-1)).to({scaleX:1.07,scaleY:1.07,x:0.3},4,cjs.Ease.get(1)).wait(82).to({y:8.9},2).to({y:6.9},2).wait(3));

	// animation
	this.instance_9 = new lib.more_games_6_mc();
	this.instance_9.setTransform(0.2,-61.5,1.074,0.039,0,180,0,67.1,57.5);
	this.instance_9._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(20).to({_off:false},0).to({regY:57.1,scaleY:0.29,y:-72.8},5).wait(60).to({regY:57.5,scaleY:0.04,y:-61.5},6,cjs.Ease.get(-1)).to({_off:true},1).wait(14));

	// graph
	this.instance_10 = new lib.more_games_10_mc();
	this.instance_10.setTransform(2.2,16.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(106));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-72.3,-59.4,145,139.6);
p.frameBounds = [rect, rect=new cjs.Rectangle(-72.2,-59.3,144.9,139.5), rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-72.3,-59.4,145,139.6), new cjs.Rectangle(-71.8,-58.9,144,139.1), new cjs.Rectangle(-70.3,-57.6,142.4,137.8), new cjs.Rectangle(-68,-55.4,140.1,135.6), new cjs.Rectangle(-67.6,-52.3,139.7,132.6), new cjs.Rectangle(-68,-55.5,140.1,135.7), new cjs.Rectangle(-70.4,-58.6,142.5,138.9), new cjs.Rectangle(-71.8,-59.5,144,139.7), new cjs.Rectangle(-72.3,-60.3,146.5,140.6), new cjs.Rectangle(-72.2,-61.3,148.7,141.6), new cjs.Rectangle(-72.2,-62.2,151.1,142.5), new cjs.Rectangle(-72.2,-64.6,151.1,144.8), new cjs.Rectangle(-72.2,-71.8,158.9,152), new cjs.Rectangle(-72.2,-77.7,164.1,158), new cjs.Rectangle(-72.2,-83.3,166.4,163.6), new cjs.Rectangle(-72.2,-89.6,166.5,169.9), new cjs.Rectangle(-72.2,-96,165.6,176.2), new cjs.Rectangle(-72.2,-95.9,164.1,176.2), new cjs.Rectangle(-72.2,-95.9,162.5,176.2), new cjs.Rectangle(-72.2,-95.9,161.1,176.2), new cjs.Rectangle(-72.2,-95.9,160.2,176.2), rect=new cjs.Rectangle(-72.2,-95.9,160,176.2), rect, rect, rect, rect, new cjs.Rectangle(-74.5,-95.9,162.3,176.2), rect=new cjs.Rectangle(-72.2,-95.9,160,176.2), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-74.5,-95.9,162.3,176.2), rect=new cjs.Rectangle(-72.2,-95.9,160,176.2), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-72.3,-96,160.1,176.2), new cjs.Rectangle(-72.2,-95.1,160.6,175.4), new cjs.Rectangle(-72.2,-92.5,161.4,172.7), new cjs.Rectangle(-72.2,-88.1,162.1,168.3), new cjs.Rectangle(-72.2,-82,162.5,162.3), new cjs.Rectangle(-72.2,-74.2,162.4,154.4), new cjs.Rectangle(-72.2,-64.6,161.3,144.8), new cjs.Rectangle(-72.2,-62.2,158.6,142.5), new cjs.Rectangle(-72.2,-61.8,153.8,142), new cjs.Rectangle(-72.2,-61.4,148,141.6), new cjs.Rectangle(-72.2,-61,147.1,141.2), new cjs.Rectangle(-72.2,-60.6,146,140.8), new cjs.Rectangle(-72.2,-60.2,145,140.4), new cjs.Rectangle(-72.2,-59.8,144.9,140), new cjs.Rectangle(-72.3,-59.4,145,139.6), new cjs.Rectangle(-72.2,-58.3,144.9,138.5), new cjs.Rectangle(-72.3,-57.4,145,137.6), new cjs.Rectangle(-72.2,-58.3,144.9,138.6), rect=new cjs.Rectangle(-72.3,-59.4,145,139.6), rect, rect];


(lib.logo_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("Ak2F3QgagPgdgZIABAAQh0hjg1hFIgFgIIgCgBIgKgOIgBgCQgpAyhWBFQgWASgTALQgNAHgNgFQgWgGgZgLQhmgyg0gnQg7gvgmg1QgWgfgNggQgPgggEgiQgLhiA/g0QAnghA2gGQAdgEAaAEQAbgJAfgDQAjgEAjADQAWACAVAFQAjgZA0gGIAAAAIACAAIAKgBIACAAIADAAQAeg8A+gcQA/geBHAKQBSANAyAuQAkAgAZA2QAmgsAsgVIAAAAQA+gfBPANQBIAKAzAvQAPAOAMAPQAwAJAdAbQAXAVAQAiQAYgcAdgOQAegOAlABIgDgHIgCgNIAAgBIAAgBIgBgDIAAgBQgGg2AigcQAWgSAdgEQAhgDAZANQASAJAPASQAKgWAQgMIgBAAQAWgTAhgDQAdgEAZANQApATAGA2IAAADIABAOIAAAFIAHgIIA/gsIADgBIACgBIAIgDQA4gXA6ANQAxAJAjAkQAYAYARAlIAFAKIAAADQAKAZAGAcIAAABIACAPIAAAAQAEAlgEAqIgBALQgJBIgiBNQgeBDhLBnQgSAagTASQgLALgPgBQgaAAgfgGIAAAAQh+gXhDgcQhOghg5gvQgigdgZggIgaAVIgBAAIAEAIQABAFgKADQgIACgLgBQgqAZhDAeQgXAKgSAFQgMADgKgGQgRgKgTgQQgogjgcgcQgFAGgFACQgRAGgQAEQgiAhgoAfIgBAAIgBABQhGAyiJA9QgiAPgeAIIgLACQgMAAgLgHg");

	// animation
	this.instance = new lib.beam_light_0_mc();
	this.instance.setTransform(-220,0,1,1,30);

	this.instance.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(59).to({regX:-0.1,regY:0.1,scaleX:0.53,scaleY:0.53,x:-200.1},0).to({regX:0,regY:0,scaleX:1,scaleY:1,rotation:29.9,x:0},15).to({regX:0.1,regY:-0.1,scaleX:0.53,scaleY:0.53,rotation:30,x:200.1},15).wait(1));

	// graph
	this.instance_1 = new lib.logo_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(90));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-110,-40,220,80);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.instruction_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// icon
	this.instance = new lib.instruction_1_mc_1();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.bg_large_buttons_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect];


(lib.full_screen_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(2));

	// icon
	this.instance = new lib.full_screen_1_mc();

	this.instance_1 = new lib.full_screen_2_mc();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

	// bg
	this.instance_2 = new lib.bg_small_buttons_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(2));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect, rect];


(lib.free_games_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.free_games_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(39).to({y:-5},5).to({y:0},5).to({y:-5},5).to({y:0},5).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-60,-61,120,120), new cjs.Rectangle(-60,-62,120,120), new cjs.Rectangle(-60,-63,120,120), new cjs.Rectangle(-60,-64,120,120), new cjs.Rectangle(-60,-65,120,120), new cjs.Rectangle(-60,-64,120,120), new cjs.Rectangle(-60,-63,120,120), new cjs.Rectangle(-60,-62,120,120), new cjs.Rectangle(-60,-61,120,120), new cjs.Rectangle(-60,-60,120,120), new cjs.Rectangle(-60,-61,120,120), new cjs.Rectangle(-60,-62,120,120), new cjs.Rectangle(-60,-63,120,120), new cjs.Rectangle(-60,-64,120,120), new cjs.Rectangle(-60,-65,120,120), new cjs.Rectangle(-60,-64,120,120), new cjs.Rectangle(-60,-63,120,120), new cjs.Rectangle(-60,-62,120,120), new cjs.Rectangle(-60,-61,120,120), new cjs.Rectangle(-60,-60,120,120)];


(lib.free_games_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// icon
	this.instance = new lib.free_games_3_mc();
	this.instance.setTransform(0,0,0.833,0.833);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// icon
	this.instance_1 = new lib.free_games_1_mc();
	this.instance_1.setTransform(0,0,0.833,0.833);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// bg
	this.instance_2 = new lib.bg_small_buttons_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.facebook_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.facebook_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:1.17,scaleY:1.17},0).wait(1).to({scaleX:1,scaleY:1,alpha:0.801},0).wait(1).to({scaleX:1.17,scaleY:1.17,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect, new cjs.Rectangle(-70,-70,140,140), new cjs.Rectangle(-60,-60,120,120), new cjs.Rectangle(-70,-70,140,140)];


(lib.credits_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// icon
	this.instance = new lib.credits_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.bg_small_buttons_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.banner_play_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.banner_play_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(29).to({scaleX:0.83,scaleY:0.83,x:-5},10).to({x:5},10).to({scaleX:1,scaleY:1,x:0},10).wait(21));

	// bg
	this.instance_1 = new lib.banner_play_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(80));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.banner_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// icon
	this.instance = new lib.banner_play_0_mc();
	this.instance.setTransform(0,100,0.75,0.75);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// graph
	this.instance_1 = new lib.banner_2_img();
	this.instance_1.setTransform(-87,-130,0.867,0.867);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AuDUUMAAAgomIcHAAMAAAAomg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-130,180,275);
p.frameBounds = [rect];


(lib.banner_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// icon
	this.instance = new lib.banner_play_0_mc();
	this.instance.setTransform(0,100,0.75,0.75);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// graph
	this.instance_1 = new lib.banner_1_img();
	this.instance_1.setTransform(-87,-130,0.867,0.867);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AuDUTMAAAgolIcHAAMAAAAolg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-130,180,275);
p.frameBounds = [rect];


(lib.again_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// icon
	this.instance = new lib.again_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.bg_large_buttons_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect];


(lib.redirect_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.remove_btn = new lib.remove_btn();
	this.remove_btn.setTransform(585,115);
	new cjs.ButtonHelper(this.remove_btn, 0, 1, 2, false, new lib.remove_btn(), 3);

	this.timeline.addTween(cjs.Tween.get(this.remove_btn).wait(1));

	// banner
	this.banner_mc = new lib.redirect_2_mc();
	this.banner_mc.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.banner_mc).wait(1));

	// bg
	this.instance = new lib.redirect_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.preloader_9_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// indicator
	this.indicator_mc = new lib.preloader_6_mc();
	this.indicator_mc.setTransform(-130,-15);

	this.timeline.addTween(cjs.Tween.get(this.indicator_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-150,-35,300,70);
p.frameBounds = [rect];


(lib.orientation_lock_9_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.orientation_lock_7_mc();
	this.instance.setTransform(-18.5,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-53.5,-12,107,24);
p.frameBounds = [rect];


(lib.orientation_lock_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.orientation_lock_9_mc();
	this.instance.setTransform(0,-208);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// graph
	this.instance_1 = new lib.orientation_lock_5_mc();
	this.instance_1.setTransform(0,210);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// graph
	this.instance_2 = new lib.orientation_lock_4_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// graph
	this.instance_3 = new lib.orientation_lock_3_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-150,-250,300,500);
p.frameBounds = [rect];


(lib.orientation_lock_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.orientation_lock_10_mc();
	this.instance.setTransform(440,210);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// graph
	this.instance_1 = new lib.orientation_lock_2_mc();
	this.instance_1.setTransform(210,280.1,0.833,0.833,0,0,0,0,0.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// graph
	this.instance_2 = new lib.orientation_lock_2_mc();
	this.instance_2.setTransform(510,430,0.833,0.833,90);
	this.instance_2.alpha = 0.5;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(85,71.7,633.3,483.3);
p.frameBounds = [rect];


(lib.orientation_lock_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.orientation_lock_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("EhduAwcMAAAhg2MC7dAAAMAAABg2g");
	this.shape.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-10,1200,620);
p.frameBounds = [rect];


(lib.InstructionScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.remove_btn = new lib.remove_btn();
	this.remove_btn.setTransform(750,50);
	new cjs.ButtonHelper(this.remove_btn, 0, 1, 2, false, new lib.remove_btn(), 3);

	this.timeline.addTween(cjs.Tween.get(this.remove_btn).wait(1));

	// text
	this.instance = new lib.instruction_2_mc();
	this.instance.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.instruction_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.pum_light_4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.l4();
	this.instance.setTransform(-3.3,-1.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.pumpkin_light4_img();
	this.instance_1.setTransform(-187.5,-116);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-187.5,-116,375,232);
p.frameBounds = [rect];


(lib.pum_light_3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.l3();
	this.instance.setTransform(-3.3,-1.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.pumpkin_light3_img();
	this.instance_1.setTransform(-187.5,-116);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-187.5,-116,375,232);
p.frameBounds = [rect];


(lib.pum_light_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.l2();
	this.instance.setTransform(-3.3,-1.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.pumpkin_light2_img();
	this.instance_1.setTransform(-187.5,-116);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-187.5,-116,375,232);
p.frameBounds = [rect];


(lib.pum_light_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.l1();
	this.instance.setTransform(-3.3,-1.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.pumpkin_light1();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-187.5,-116,375,232);
p.frameBounds = [rect];


(lib.prev_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.nav_mc();
	this.instance.setTransform(133.3,0,0.889,0.889,0,0,180,-150,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-225.7,426.5,451.4);
p.frameBounds = [rect];


(lib.prev_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.nav_2_mc();
	this.instance.setTransform(0,0,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-47,-254,387,508);
p.frameBounds = [rect];


(lib.pointer_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.body_pointer_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.83,scaleY:0.83},14).to({scaleX:1,scaleY:1},15).wait(1));

	// animation
	this.waves_mc = new lib.animation_for_pointer_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.waves_mc).wait(30));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-112,-59,120,120);
p.frameBounds = [rect, new cjs.Rectangle(-110.6,-58.2,118.6,118.6), new cjs.Rectangle(-109.3,-57.5,117.2,117.2), new cjs.Rectangle(-107.9,-56.8,115.7,115.7), new cjs.Rectangle(-106.6,-56.1,114.3,114.3), new cjs.Rectangle(-105.3,-55.4,112.9,112.9), new cjs.Rectangle(-104,-54.7,111.5,111.5), new cjs.Rectangle(-102.6,-54,110,110), new cjs.Rectangle(-101.3,-53.3,108.6,108.6), new cjs.Rectangle(-99.9,-52.6,107.2,107.2), new cjs.Rectangle(-98.6,-51.9,105.7,105.7), new cjs.Rectangle(-97.3,-51.2,104.3,104.3), new cjs.Rectangle(-95.9,-50.5,102.9,102.9), new cjs.Rectangle(-94.6,-49.8,101.5,101.5), new cjs.Rectangle(-93.3,-49.1,100,100), new cjs.Rectangle(-94.5,-49.8,101.4,101.4), new cjs.Rectangle(-95.8,-50.4,102.7,102.7), new cjs.Rectangle(-97,-51.1,104,104), new cjs.Rectangle(-98.3,-51.7,105.4,105.4), new cjs.Rectangle(-99.5,-52.4,106.7,106.7), new cjs.Rectangle(-100.7,-53,108,108), new cjs.Rectangle(-102,-53.7,109.4,109.4), new cjs.Rectangle(-103.2,-54.4,110.7,110.7), new cjs.Rectangle(-104.5,-55,112,112), new cjs.Rectangle(-105.7,-55.7,113.4,113.4), new cjs.Rectangle(-107,-56.3,114.7,114.7), new cjs.Rectangle(-108.2,-57,116,116), new cjs.Rectangle(-109.5,-57.6,117.4,117.4), new cjs.Rectangle(-110.7,-58.3,118.7,118.7), new cjs.Rectangle(-112,-59,120,120)];


(lib.pam_body2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.pumpkin_front_part2();
	this.instance.setTransform(-0.6,-104.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// graph
	this.instance_1 = new lib.pumpkin2_part2();
	this.instance_1.setTransform(1.5,114.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// graph
	this.instance_2 = new lib.pumpkin2_part5();
	this.instance_2.setTransform(0.4,65.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// graph
	this.instance_3 = new lib.pumpkin2_part6();
	this.instance_3.setTransform(-74.1,12.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// graph
	this.instance_4 = new lib.pumpkin2_part8();
	this.instance_4.setTransform(73.8,12.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// graph
	this.instance_5 = new lib.pumpkin2_part1();
	this.instance_5.setTransform(0,64.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// graph
	this.instance_6 = new lib.l1();
	this.instance_6.setTransform(-3,63.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-187.5,-180.4,375,360.9);
p.frameBounds = [rect];


(lib.next_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.nav_mc();
	this.instance.setTransform(-133.3,0,0.889,0.889,0,0,0,-150,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-346.5,-225.7,426.5,451.4);
p.frameBounds = [rect];


(lib.next_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.nav_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-339.9,-254,387,508);
p.frameBounds = [rect];


(lib.location_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.location_0_mc();

	this.instance_1 = new lib.animation_location_4_mc();

	this.instance_2 = new lib.location_1_4_mc();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).wait(1));

	// shadow
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.2)").s().p("AsJMJQlClCAAnHQAAnGFClDQFDlCHGAAQHHAAFCFCQFCFDABHGQgBHHlCFCQlCFCnHABQnGgBlDlCg");
	this.shape.setTransform(7,7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(3));

	// bg
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("rgba(0,0,0,0.008)").s().p("AtyNzQlvluAAoFQAAoEFvluQFuluIEgBQIFABFuFuQFuFuABIEQgBIFluFuQluFvoFAAQoEAAlulvg");

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(3));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-140,280,280);
p.frameBounds = [rect, rect, rect];


(lib.location_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.location_0_mc();

	this.instance_1 = new lib.animation_location_3_mc();

	this.instance_2 = new lib.location_1_3_mc();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).wait(1));

	// shadow
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.2)").s().p("AsJMJQlClCAAnHQAAnGFClDQFDlCHGAAQHHAAFCFCQFCFDABHGQgBHHlCFCQlCFCnHABQnGgBlDlCg");
	this.shape.setTransform(7,7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(3));

	// bg
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("rgba(0,0,0,0.008)").s().p("AtyNzQlvluAAoFQAAoEFvluQFuluIEgBQIFABFuFuQFuFuABIEQgBIFluFuQluFvoFAAQoEAAlulvg");

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(3));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-140,280,280);
p.frameBounds = [rect, rect, rect];


(lib.location_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.location_0_mc();

	this.instance_1 = new lib.animation_location_2_mc();

	this.instance_2 = new lib.location_1_2_mc();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).wait(1));

	// shadow
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.2)").s().p("AsJMJQlClCAAnHQAAnGFClDQFDlCHGAAQHHAAFCFCQFCFDABHGQgBHHlCFCQlCFCnHABQnGgBlDlCg");
	this.shape.setTransform(7,7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(3));

	// bg
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("rgba(0,0,0,0.008)").s().p("AtyNzQlvluAAoFQAAoEFvluQFuluIEgBQIFABFuFuQFuFuABIEQgBIFluFuQluFvoFAAQoEAAlulvg");

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(3));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-140,280,280);
p.frameBounds = [rect, rect, rect];


(lib.location_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.location_0_mc();

	this.instance_1 = new lib.animation_location_1_mc();

	this.instance_2 = new lib.location_1_1_mc();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).wait(1));

	// shadow
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.2)").s().p("AsJMJQlClCAAnHQAAnGFClDQFDlCHGAAQHHAAFCFCQFCFDABHGQgBHHlCFCQlCFCnHABQnGgBlDlCg");
	this.shape.setTransform(7,7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(3));

	// bg
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("rgba(0,0,0,0.008)").s().p("AtyNzQlvluAAoFQAAoEFvluQFuluIEgBQIFABFuFuQFuFuABIEQgBIFluFuQluFvoFAAQoEAAlulvg");

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(3));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-140,280,280);
p.frameBounds = [rect, rect, rect];


(lib.indicator_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AuqCLQg2ABgngmQglgmgBg2QABg0AlgnQAnglA2gBIdqAAQA1ABAmAlQAnAngBA0QABA2gnAmQgmAmg1gBg");
	mask.setTransform(109,14);

	// text
	this.output_numbers_comp = new lib.output_numbers_1_mc();
	this.output_numbers_comp.setTransform(110.1,-19.4,0.6,0.6,0,0,0,0.1,1);

	this.output_numbers_comp.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.output_numbers_comp).wait(1));

	// indicator
	this.indicator_mc = new lib.indicator_2_mc();

	this.indicator_mc.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.indicator_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(2,2,216,26);
p.frameBounds = [rect];


(lib.hint_filter_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		устанавливаем рус. или англ. название
		https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes
		*/
		this.stop();
		this.mouseChildren = false;
		this.mouseEnabled = false;
		this.body_mc.gotoAndStop(0);
		var lang_str = window.navigator.language || navigator.userLanguage;
		lang_str = lang_str.split("-")[0].toLowerCase();
		if ((lang_str == "ru") || (lang_str == "uk") || (lang_str == "be"))
		{
			this.body_mc.gotoAndStop("ru");
		}
		else if (lang_str == "de")
		{
			this.body_mc.gotoAndStop("de");
		}
		else if (lang_str == "fr")
		{
			this.body_mc.gotoAndStop("fr");
		}
		else if (lang_str == "es")
		{
			this.body_mc.gotoAndStop("es");
		}
		else if (lang_str == "pt")
		{
			this.body_mc.gotoAndStop("pt");
		}
		else
		{
			this.body_mc.gotoAndStop("en");
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.body_hint_filter_mc();
	this.body_mc.setTransform(0,0,1,1,0,0,0,-0.5,-0.5);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-89.5,-29.5,210,150);
p.frameBounds = [rect];


(lib.check_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.check_1_mc();
	this.instance.alpha = 0.012;

	this.instance_1 = new lib.check_2_mc();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect, rect];


(lib.animation_hint_filter_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_149 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(149).call(this.frame_149).wait(1));

	// animation
	this.instance = new lib.hint_filter_mc();
	this.instance.setTransform(0.5,0.5,1,1,0,0,0,0.5,0.5);
	this.instance.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(59).to({alpha:1},10).wait(70).to({alpha:0.012},10).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-89.5,-29.5,210,150);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.CurtainScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.curtain_0_mc();
	this.body_mc.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-1200,0,3200,600);
p.frameBounds = [rect];


(lib.CopyrightScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// screen
	this.screen_mc = new lib.copyright_2_mc();
	this.screen_mc.setTransform(1000,600,1,1,0,0,0,600,300);

	this.timeline.addTween(cjs.Tween.get(this.screen_mc).wait(1));

	// bg
	this.instance = new lib.copyright_1_mc();
	this.instance.alpha = 0.801;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.radio_button_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// button_0
	this.button_0_mc = new lib.radio_button_1_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.button_0_mc).wait(1));

	// button_1
	this.button_1_mc = new lib.radio_button_1_1_mc();
	this.button_1_mc.setTransform(0,40);

	this.timeline.addTween(cjs.Tween.get(this.button_1_mc).wait(1));

	// button_2
	this.button_2_mc = new lib.radio_button_1_2_mc();
	this.button_2_mc.setTransform(0,80);

	this.timeline.addTween(cjs.Tween.get(this.button_2_mc).wait(1));

	// button_3
	this.button_3_mc = new lib.radio_button_1_3_mc();
	this.button_3_mc.setTransform(0,120);

	this.timeline.addTween(cjs.Tween.get(this.button_3_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,300,160);
p.frameBounds = [rect];


(lib.radio_button_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		* @author edapskov
		* @copyright 2018 edapskov v 1.0
		*/
		createjs.EventDispatcher.initialize(this);
		/*
		
		*/
		this.gotoAndStop(0);
		this.mouseEnabled = true;
		this.mouseChildren = true;
		/*
		
		*/
		var container_mc = this.body_mc;
		container_mc.gotoAndStop(0);
		container_mc.mouseEnabled = true;
		container_mc.mouseChildren = true;
		/*
		
		*/
		var _that = this;
		var _value_num = 0;
		var _totalButtons_num = Number(container_mc.numChildren);
		/*
		
		*/
		this.setValueFunc = function(value_num)
		{
			_updateValueFunc(value_num);
		}
		/*
		
		*/
		this.getValueFunc = function()
		{
			return _getValueFunc();
		}
		/*
		
		*/
		function _updateButtonsFunc()
		{
			/*
			
			*/
			var button_mc;
			var i = 0;
			/*
			
			*/
			while(i < _totalButtons_num)
			{
				/*
				
				*/
				if(container_mc["button_" + i + "_mc"])
				{
					/*
					
					*/
					button_mc = container_mc["button_" + i + "_mc"];
					button_mc.gotoAndStop(0);
					button_mc.name = "button_" + i + "_mc";
					/*
					
					*/
					if(i == _value_num)
					{
						/*
						
						*/
						button_mc.mouseEnabled = false;
						button_mc.mouseChildren = false;
						button_mc.cursor = "default";
						button_mc.removeEventListener("click", _onClickButtonMcFunc, false);
						/*
						
						*/
						if(button_mc.check_mc)
						{
							button_mc.check_mc.gotoAndStop(1);
						}
					}
					else
					{
						/*
						
						*/
						button_mc.mouseEnabled = true;
						button_mc.mouseChildren = true;
						button_mc.cursor = "pointer";
						button_mc.addEventListener("click", _onClickButtonMcFunc, false);
						/*
						
						*/
						if(button_mc.check_mc)
						{
							button_mc.check_mc.gotoAndStop(0);
						}
					}
				}
				/*
				
				*/
				i++;
			}
		}
		/*
		
		*/
		function _onClickButtonMcFunc(event)
		{
			var current_mc = event.currentTarget;
			var temp_arr = current_mc.name.split("_");
			_updateValueFunc(temp_arr[1]);
		}
		/*
		 
		*/
		function _updateValueFunc(value_num)
		{
			/*
			
			*/
			if(value_num === undefined)
			{
				value_num = 0;
			}
			else
			{
				value_num = Number(value_num);
			}
			/*
			
			*/
			if(value_num < 0)
			{
				value_num = 0;
			}
			else if(value_num >= _totalButtons_num)
			{
				value_num = Number(_totalButtons_num - 1);
			}
			/*
			
			*/
			_value_num = value_num;
			/*
			
			*/
			_updateButtonsFunc();
			/*
			
			*/
			var user_event = new createjs.Event("change_radio_button");
			user_event.numberValue = _value_num;
			_that.dispatchEvent(user_event);
		}
		/*
		
		*/
		function _getValueFunc()
		{
			return _value_num;
		}
		/*
		
		*/
		_updateButtonsFunc();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.radio_button_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,300,160);
p.frameBounds = [rect];


(lib.GravityExplosionMC = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		* @author edapskov
		* @copyright 2019 edapskov v 1.0
		*/
		this.gotoAndStop(0);
		this.mouseEnabled = false;
		this.mouseChildren = false;
		var body_mc = this.body_mc;
		body_mc.gotoAndStop(0);
		var example_mc = body_mc.example_mc;
		example_mc.gotoAndStop(0);
		example_mc.visible = false;
		/*
		переменные
		*/
		var _that = this;
		var _particleMaxSpeed_num = 4;
		var _particleFadeSpeed_num = 0.01;
		var _particleTotal_num = 25;
		var _particleRange_num = 100;
		var _gravity_num = 0.4;
		/*
		функция добавления частиц
		*/
		function _createExplosionFunc()
		{
			/*
			
			*/
			var particle_mc;
			var i = 0;
			/*
			
			*/
			while (i < _particleTotal_num)
			{
				/*
				
				*/
				var particle_mc = new lib.ParticleGravityExplosionMC();
				body_mc.addChild(particle_mc);
				particle_mc.gotoAndStop(0);
				particle_mc.gotoAndStop(Math.floor(Math.random() * particle_mc.totalFrames));
				particle_mc.x = 0;
				particle_mc.y = 0;
				particle_mc.rotation = Math.random() * 360;
				particle_mc.alpha = Math.random() * (1 - 0.5) + 0.5;
				/*
				
				*/
				particle_mc.boundyLeft_num = - _particleRange_num;
				particle_mc.boundyTop_num = - _particleRange_num;
				particle_mc.boundyRight_num = _particleRange_num;
				particle_mc.boundyBottom_num = _particleRange_num;
				/*
				
				*/
				particle_mc.speedX_num = Math.random() * _particleMaxSpeed_num - Math.random() * _particleMaxSpeed_num;
				particle_mc.speedY_num = Math.random() * _particleMaxSpeed_num - (Math.random() * _particleMaxSpeed_num);
				particle_mc.speedX_num *= _particleMaxSpeed_num;
				particle_mc.speedY_num *= _particleMaxSpeed_num;
				/*
				
				*/
				particle_mc.fadeSpeed_num = Math.random() * _particleFadeSpeed_num;
				/*
				
				*/
				particle_mc.addEventListener("tick", _onTickParticleFunc, false);
				/*
				
				*/
				i++;
			}
		}
		/*
		обновляем в каждом кадре
		*/
		function _onTickParticleFunc(event)
		{
			/*
			получаем частицу
			*/
			var target_mc = event.target;
			//target_mc.gotoAndStop(0);
			/*
			
			*/
			target_mc.alpha -= target_mc.fadeSpeed_num;
			target_mc.x += target_mc.speedX_num;
			target_mc.y += target_mc.speedY_num;
			/*
			
			*/
			if(target_mc.speedY_num < _particleMaxSpeed_num)
			{
				target_mc.speedY_num += _gravity_num;
			}
			/*
			
			*/
			if (target_mc.alpha <= 0 ||	target_mc.x < target_mc.boundyLeft_num || target_mc.x > target_mc.boundyRight_num || target_mc.y < target_mc.boundyTop_num || target_mc.y > target_mc.boundyBottom_num)
			{
				/*
				
				*/
				target_mc.parent.removeChild(target_mc);
				/*
				
				*/
				_particleTotal_num--;
				if(_particleTotal_num <= 0)
				{
					_that.parent.removeChild(_that);
				}
			}
		}
		/*
		запускаем
		*/
		_createExplosionFunc();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.gravity_explosion_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-18,-18,36,36);
p.frameBounds = [rect];


(lib.sound_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(2));

	// icon
	this.instance = new lib.sound_1_mc();

	this.instance_1 = new lib.sound_2_mc();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

	// bg
	this.instance_2 = new lib.bg_small_buttons_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(2));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect, rect];


(lib.play_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.play_0_mc();
	this.instance.setTransform(0,0,0.842,0.842);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:0.95,scaleY:0.95},0).wait(1).to({scaleX:0.84,scaleY:0.84,alpha:0.801},0).wait(1).to({scaleX:0.95,scaleY:0.95,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect, new cjs.Rectangle(-90,-90,180,180), new cjs.Rectangle(-80,-80,160,160), new cjs.Rectangle(-90,-90,180,180)];


(lib.photo_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.photo_0_mc();
	this.instance.setTransform(0,0,0.842,0.842);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:0.95,scaleY:0.95},0).wait(1).to({scaleX:0.84,scaleY:0.84,alpha:0.801},0).wait(1).to({scaleX:0.95,scaleY:0.95,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect, new cjs.Rectangle(-90,-90,180,180), new cjs.Rectangle(-80,-80,160,160), new cjs.Rectangle(-90,-90,180,180)];


(lib.next_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.next_0_mc();
	this.instance.setTransform(0,0,0.842,0.842);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:0.95,scaleY:0.95},0).wait(1).to({scaleX:0.84,scaleY:0.84,alpha:0.801},0).wait(1).to({scaleX:0.95,scaleY:0.95,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect, new cjs.Rectangle(-90,-90,180,180), new cjs.Rectangle(-80,-80,160,160), new cjs.Rectangle(-90,-90,180,180)];


(lib.more_games_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.more_games_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApNOEQhXgBg9g9Qg9g+gBhWIAA1jQABhWA9g+QA9g9BXgBISbAAQBWABA+A9QA9A+ABBWIAAVjQgBBWg9A+Qg+A9hWABg");
	this.shape.setTransform(0,-9);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-99,160,180);
p.frameBounds = [rect];


(lib.more_games_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.more_games_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(4));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-99,160,180);
p.frameBounds = [rect, rect, rect, rect];


(lib.logo_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.logo_0_mc();
	this.instance.setTransform(0,0,0.909,0.909);

	this.instance_1 = new lib.logo_1_mc();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1,p:{scaleX:1,scaleY:1,alpha:1}}]},1).to({state:[{t:this.instance_1,p:{scaleX:0.909,scaleY:0.909,alpha:0.801}}]},1).to({state:[{t:this.instance_1,p:{scaleX:1,scaleY:1,alpha:1}}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-372.6,-230.8,472.7,461.7);
p.frameBounds = [rect, new cjs.Rectangle(-110,-40,220,80), new cjs.Rectangle(-100,-36.3,200,72.7), new cjs.Rectangle(-110,-40,220,80)];


(lib.instruction_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.instruction_0_mc();
	this.instance.setTransform(0,0,0.842,0.842);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:0.95,scaleY:0.95},0).wait(1).to({scaleX:0.84,scaleY:0.84,alpha:0.801},0).wait(1).to({scaleX:0.95,scaleY:0.95,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect, new cjs.Rectangle(-90,-90,180,180), new cjs.Rectangle(-80,-80,160,160), new cjs.Rectangle(-90,-90,180,180)];


(lib.free_games_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.free_games_0_mc();
	this.instance.setTransform(0,0,0.917,0.917);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:1,scaleY:1},0).wait(1).to({scaleX:0.92,scaleY:0.92,alpha:0.801},0).wait(1).to({scaleX:1,scaleY:1,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect, new cjs.Rectangle(-60,-60,120,120), new cjs.Rectangle(-55,-55,110,110), new cjs.Rectangle(-60,-60,120,120)];


(lib.credits_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.credits_0_mc();
	this.instance.setTransform(0,0,0.917,0.917);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:1,scaleY:1},0).wait(1).to({scaleX:0.92,scaleY:0.92,alpha:0.801},0).wait(1).to({scaleX:1,scaleY:1,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect, new cjs.Rectangle(-60,-60,120,120), new cjs.Rectangle(-55,-55,110,110), new cjs.Rectangle(-60,-60,120,120)];


(lib.again_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.again_0_mc();
	this.instance.setTransform(0,0,0.842,0.842);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:0.95,scaleY:0.95},0).wait(1).to({scaleX:0.84,scaleY:0.84,alpha:0.801},0).wait(1).to({scaleX:0.95,scaleY:0.95,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect, new cjs.Rectangle(-90,-90,180,180), new cjs.Rectangle(-80,-80,160,160), new cjs.Rectangle(-90,-90,180,180)];


(lib.RedirectScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.redirect_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.PreloaderScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// logo
	this.logo_mc = new lib.preloader_5_mc();
	this.logo_mc.setTransform(400,260);

	this.timeline.addTween(cjs.Tween.get(this.logo_mc).wait(1));

	// play
	this.play_mc = new lib.preloader_12_mc();
	this.play_mc.setTransform(400,495);

	this.timeline.addTween(cjs.Tween.get(this.play_mc).wait(1));

	// indicator
	this.indicator_mc = new lib.preloader_9_mc();
	this.indicator_mc.setTransform(400,495);

	this.timeline.addTween(cjs.Tween.get(this.indicator_mc).wait(1));

	// bg
	this.bg_mc = new lib.preloader_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.bg_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.OrientationLockScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// screen
	this.screen_mc = new lib.orientation_lock_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.screen_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-10,1200,620);
p.frameBounds = [rect];


(lib.pumpkin_hero_main = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// pumpkin_decor_front
	this.instance = new lib.pumpkin_decor_front4_img();
	this.instance.setTransform(25.8,95.5,1,1,6.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hat_all
	this.instance_1 = new lib.hat3_img();
	this.instance_1.setTransform(-12.9,-194.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// pam_body1
	this.instance_2 = new lib.pam_body1();
	this.instance_2.setTransform(0.3,10.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// pum_light_all
	this.instance_3 = new lib.pum_light_1();
	this.instance_3.setTransform(0.6,74.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// leaf_all
	this.instance_4 = new lib.leaf1_img();
	this.instance_4.setTransform(-337.2,41);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// pumpkin_decor_back_all
	this.instance_5 = new lib.pumpkin_decor_back1_img();
	this.instance_5.setTransform(-343.7,-197);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-343.7,-197,687.5,426.2);
p.frameBounds = [rect];


(lib.pum_light_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.pum_light_1();

	this.instance_1 = new lib.pum_light_2();

	this.instance_2 = new lib.pum_light_3();

	this.instance_3 = new lib.pum_light_4();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-187.5,-116,375,232);
p.frameBounds = [rect, rect, rect, rect];


(lib.locations_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_74 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(74).call(this.frame_74).wait(1));

	// decor
	this.explosion_1_comp = new lib.explosion_1_1_mc();
	this.explosion_1_comp.setTransform(130,130);
	this.explosion_1_comp._off = true;

	this.timeline.addTween(cjs.Tween.get(this.explosion_1_comp).wait(54).to({_off:false},0).wait(21));

	// location_4
	this.location_4 = new lib.location_4_mc();
	this.location_4.setTransform(130,500);

	this.timeline.addTween(cjs.Tween.get(this.location_4).wait(59).to({regX:0.1,regY:0.1,scaleX:0.36,scaleY:0.36,x:130.1,y:130.1,alpha:0.012},0).to({regX:0.2,regY:0.2,scaleX:1.14,scaleY:1.14,x:130.3,y:130.3,alpha:0.672},10).to({regX:0,regY:0,scaleX:1,scaleY:1,x:130,y:130,alpha:1},5).wait(1));

	// decor
	this.explosion_1_comp_1 = new lib.explosion_1_1_mc();
	this.explosion_1_comp_1.setTransform(-130,130);
	this.explosion_1_comp_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.explosion_1_comp_1).wait(44).to({_off:false},0).wait(31));

	// location_3
	this.location_3 = new lib.location_3_mc();
	this.location_3.setTransform(-130,500);

	this.timeline.addTween(cjs.Tween.get(this.location_3).wait(49).to({regX:-0.1,regY:0.1,scaleX:0.36,scaleY:0.36,y:130.1,alpha:0.012},0).to({regX:-0.2,regY:0.2,scaleX:1.14,scaleY:1.14,x:-130.2,y:130.3,alpha:0.672},10).to({regX:0,regY:0,scaleX:1,scaleY:1,x:-130,y:130,alpha:1},5).wait(11));

	// decor
	this.explosion_1_comp_2 = new lib.explosion_1_1_mc();
	this.explosion_1_comp_2.setTransform(130,-130);
	this.explosion_1_comp_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.explosion_1_comp_2).wait(34).to({_off:false},0).wait(41));

	// location_2
	this.location_2 = new lib.location_2_mc();
	this.location_2.setTransform(130,-500);

	this.timeline.addTween(cjs.Tween.get(this.location_2).wait(39).to({regX:0.1,regY:-0.1,scaleX:0.36,scaleY:0.36,x:130.1,y:-130,alpha:0.012},0).to({regX:0.2,regY:-0.2,scaleX:1.14,scaleY:1.14,x:130.3,y:-130.2,alpha:0.672},10).to({regX:0,regY:0,scaleX:1,scaleY:1,x:130,y:-130,alpha:1},5).wait(21));

	// decor
	this.explosion_1_comp_3 = new lib.explosion_1_1_mc();
	this.explosion_1_comp_3.setTransform(-130,-130);
	this.explosion_1_comp_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.explosion_1_comp_3).wait(24).to({_off:false},0).wait(51));

	// location_1
	this.location_1 = new lib.location_1_mc();
	this.location_1.setTransform(-130,-500);

	this.timeline.addTween(cjs.Tween.get(this.location_1).wait(29).to({regX:-0.1,regY:-0.1,scaleX:0.36,scaleY:0.36,y:-130,alpha:0.012},0).to({regX:-0.2,regY:-0.2,scaleX:1.14,scaleY:1.14,x:-130.2,y:-130.2,alpha:0.672},10).to({regX:0,regY:0,scaleX:1,scaleY:1,x:-130,y:-130,alpha:1},5).wait(31));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-270,-640,540,1280);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-279,-640,549.1,1280), new cjs.Rectangle(-290,-290,560,930), new cjs.Rectangle(-285.9,-285.9,555.9,925.9), new cjs.Rectangle(-281.8,-281.8,551.9,921.9), new cjs.Rectangle(-277.8,-277.8,547.9,917.9), new cjs.Rectangle(-273.8,-273.8,543.8,913.8), rect=new cjs.Rectangle(-270,-270,540,910), rect, rect, rect, new cjs.Rectangle(-270,-279,549.2,919.1), new cjs.Rectangle(-270,-290,560,930), new cjs.Rectangle(-270,-285.9,556,925.9), new cjs.Rectangle(-270,-281.8,552,921.9), new cjs.Rectangle(-270,-277.8,548,917.9), new cjs.Rectangle(-270,-273.8,543.9,913.8), rect=new cjs.Rectangle(-270,-270,540,910), rect, rect, rect, new cjs.Rectangle(-279,-270,549.1,910), new cjs.Rectangle(-290,-270,560,560), new cjs.Rectangle(-285.9,-270,555.9,556), new cjs.Rectangle(-281.8,-270,551.9,552), new cjs.Rectangle(-277.8,-270,547.9,548), new cjs.Rectangle(-273.8,-270,543.8,543.9), rect=new cjs.Rectangle(-270,-270,540,540), rect, rect, rect, new cjs.Rectangle(-270,-270,549.2,549.2), new cjs.Rectangle(-270,-270,560,560), new cjs.Rectangle(-270,-270,556,556), new cjs.Rectangle(-270,-270,552,552), new cjs.Rectangle(-270,-270,548,548), new cjs.Rectangle(-270,-270,543.9,543.9), new cjs.Rectangle(-270,-270,540,540)];


(lib.indicator_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// indicator
	this.indicator_mc = new lib.indicator_1_mc();
	this.indicator_mc.setTransform(-110,-15);

	this.timeline.addTween(cjs.Tween.get(this.indicator_mc).wait(1));

	// bg
	this.instance = new lib.indicator_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-47,280,87);
p.frameBounds = [rect];


(lib.heroes_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.harley_0_mc();
	this.instance.setTransform(592.5,375.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// graph
	this.instance_1 = new lib.pumpkin_hero_main();
	this.instance_1.setTransform(241.7,251.9,0.645,0.645,0,0,0,0,-0.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// graph
	this.instance_2 = new lib.table_1_img();
	this.instance_2.setTransform(30.5,314);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// graph
	this.instance_3 = new lib.room_deco1_img();
	this.instance_3.setTransform(5.3,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(5.3,0,755.2,600);
p.frameBounds = [rect];


(lib.hairstyle_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.check_3_mc();
	this.check_mc.setTransform(70.1,45,0.667,0.667,0,0,0,0.1,0);

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// graph
	this.instance = new lib.hairstyle_5_img();
	this.instance.setTransform(-90,-90);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(35,35,45,0.2)").s().p("Ao1I1QjpjqgBlLQABlKDpjqQDrjrFKAAQFLAADqDrQDrDqAAFKQAAFLjrDqQjqDrlLAAQlKAAjrjrg");
	this.shape.setTransform(6,5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-90,200,180);
p.frameBounds = [rect];


(lib.hairstyle_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.check_3_mc();
	this.check_mc.setTransform(70.1,45,0.667,0.667,0,0,0,0.1,0);

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// graph
	this.instance = new lib.hairstyle_4_img();
	this.instance.setTransform(-90,-90);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(35,35,45,0.2)").s().p("Ao1I1QjpjqgBlLQABlKDpjqQDrjrFKAAQFLAADqDrQDrDqAAFKQAAFLjrDqQjqDrlLAAQlKAAjrjrg");
	this.shape.setTransform(6,5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-90,200,180);
p.frameBounds = [rect];


(lib.hairstyle_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.check_3_mc();
	this.check_mc.setTransform(70.1,45,0.667,0.667,0,0,0,0.1,0);

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// graph
	this.instance = new lib.hairstyle_3_img();
	this.instance.setTransform(-90,-90);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(35,35,45,0.2)").s().p("Ao1I1QjpjqgBlLQABlKDpjqQDrjrFKAAQFLAADqDrQDrDqAAFKQAAFLjrDqQjqDrlLAAQlKAAjrjrg");
	this.shape.setTransform(6,5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-90,200,180);
p.frameBounds = [rect];


(lib.hairstyle_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.check_3_mc();
	this.check_mc.setTransform(70.1,45,0.667,0.667,0,0,0,0.1,0);

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// graph
	this.instance = new lib.hairstyle_2_img();
	this.instance.setTransform(-90,-90);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(35,35,45,0.2)").s().p("Ao1I1QjpjqgBlLQABlKDpjqQDrjrFKAAQFLAADqDrQDrDqAAFKQAAFLjrDqQjqDrlLAAQlKAAjrjrg");
	this.shape.setTransform(6,5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-90,200,180);
p.frameBounds = [rect];


(lib.hairstyle_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.check_3_mc();
	this.check_mc.setTransform(70.1,45,0.667,0.667,0,0,0,0.1,0);

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// graph
	this.instance = new lib.hairstyle_1_img();
	this.instance.setTransform(-90,-90);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(35,35,45,0.2)").s().p("Ao1I1QjpjqgBlLQABlKDpjqQDrjrFKAAQFLAADqDrQDrDqAAFKQAAFLjrDqQjqDrlLAAQlKAAjrjrg");
	this.shape.setTransform(6,5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-90,200,180);
p.frameBounds = [rect];


(lib.filters_open_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// hint
	this.instance = new lib.animation_hint_filter_mc();
	this.instance.setTransform(-105,-135);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(50));

	// animation
	this.instance_1 = new lib.filters_body_open_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({alpha:0.801},19).to({alpha:1},30).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-194.5,-164.5,239.5,189.5);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.filters_container_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.exit_mc = new lib.filters_exit_mc();
	this.exit_mc.setTransform(0,-145);

	this.open_mc = new lib.filters_open_mc();
	this.open_mc.setTransform(0,-155);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.open_mc},{t:this.exit_mc}]}).wait(1));

	// title
	this.instance = new lib.corner_filters_mc();
	this.instance.setTransform(118,-58,0.833,0.833);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// filters
	this.filters_mc = new lib.radio_button_1_mc();
	this.filters_mc.setTransform(-120,-65);

	this.timeline.addTween(cjs.Tween.get(this.filters_mc).wait(1));

	// bg
	this.instance_1 = new lib.filters_bg_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-194.5,-319.5,395.3,449.5);
p.frameBounds = [rect];


(lib.filters_animation_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{open:0,exit:9});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}
	this.frame_19 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(10).call(this.frame_19).wait(1));

	// animation
	this.filters_container_mc = new lib.filters_container_mc();
	this.filters_container_mc.setTransform(400,730);

	this.timeline.addTween(cjs.Tween.get(this.filters_container_mc).to({y:450},9).to({y:730},10).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(205.5,410.5,395.3,449.5);
p.frameBounds = [rect, new cjs.Rectangle(205.5,379.4,395.3,449.5), new cjs.Rectangle(205.5,348.3,395.3,449.5), new cjs.Rectangle(205.5,317.2,395.3,449.5), new cjs.Rectangle(205.5,286.1,395.3,449.5), new cjs.Rectangle(205.5,255,395.3,449.5), new cjs.Rectangle(205.5,223.9,395.3,449.5), new cjs.Rectangle(205.5,192.7,395.3,449.5), new cjs.Rectangle(205.5,161.6,395.3,449.5), new cjs.Rectangle(205.5,130.5,395.3,449.5), new cjs.Rectangle(205.5,158.5,395.3,449.5), new cjs.Rectangle(205.5,186.5,395.3,449.5), new cjs.Rectangle(205.5,214.5,395.3,449.5), new cjs.Rectangle(205.5,242.5,395.3,449.5), new cjs.Rectangle(205.5,270.5,395.3,449.5), new cjs.Rectangle(205.5,298.5,395.3,449.5), new cjs.Rectangle(205.5,326.5,395.3,449.5), new cjs.Rectangle(205.5,354.5,395.3,449.5), new cjs.Rectangle(205.5,382.5,395.3,449.5), new cjs.Rectangle(205.5,410.5,395.3,449.5)];


(lib.closet_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// no
	this.earrings_0 = new lib.earrings_0_mc();
	this.earrings_0.setTransform(204,-130);

	this.glasses_0 = new lib.glasses_0_mc();
	this.glasses_0.setTransform(0,100);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.glasses_0},{t:this.earrings_0}]},4).wait(1));

	// options
	this.top_2 = new lib.top_2_mc();
	this.top_2.setTransform(100,-180);

	this.top_6 = new lib.top_6_mc();
	this.top_6.setTransform(-100,-180);

	this.bottom_2 = new lib.bottom_2_mc();
	this.bottom_2.setTransform(100,25);

	this.bottom_6 = new lib.bottom_6_mc();
	this.bottom_6.setTransform(-100,25);

	this.top_4 = new lib.top_4_mc();
	this.top_4.setTransform(100,-180);

	this.top_3 = new lib.top_3_mc();
	this.top_3.setTransform(-100,-180);

	this.bottom_4 = new lib.bottom_4_mc();
	this.bottom_4.setTransform(100,25);

	this.bottom_3 = new lib.bottom_3_mc();
	this.bottom_3.setTransform(-100,25);

	this.top_5 = new lib.top_5_mc();
	this.top_5.setTransform(-100,-180);

	this.top_1 = new lib.top_1_mc();
	this.top_1.setTransform(100,-180);

	this.bottom_5 = new lib.bottom_5_mc();
	this.bottom_5.setTransform(-100,25);

	this.bottom_1 = new lib.bottom_1_mc();
	this.bottom_1.setTransform(100,25);

	this.hair_5 = new lib.hairstyle_5_mc();
	this.hair_5.setTransform(95,170);

	this.hair_4 = new lib.hairstyle_4_mc();
	this.hair_4.setTransform(-95,170);

	this.hair_3 = new lib.hairstyle_3_mc();
	this.hair_3.setTransform(0,20);

	this.hair_2 = new lib.hairstyle_2_mc();
	this.hair_2.setTransform(95,-130);

	this.hair_1 = new lib.hairstyle_1_mc();
	this.hair_1.setTransform(-95,-130);

	this.glasses_1 = new lib.glasses_1_mc();
	this.glasses_1.setTransform(0,157);

	this.earrings_5 = new lib.earrings_5_mc();
	this.earrings_5.setTransform(55,22);

	this.earrings_4 = new lib.earrings_4_mc();
	this.earrings_4.setTransform(-55,25);

	this.earrings_3 = new lib.earrings_3_mc();
	this.earrings_3.setTransform(100,-118);

	this.earrings_2 = new lib.earrings_2_mc();
	this.earrings_2.setTransform(-100,-118);

	this.earrings_1 = new lib.earrings_1_mc();
	this.earrings_1.setTransform(0,-104);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.bottom_6},{t:this.bottom_2},{t:this.top_6},{t:this.top_2}]}).to({state:[{t:this.bottom_3},{t:this.bottom_4},{t:this.top_3},{t:this.top_4}]},1).to({state:[{t:this.bottom_1},{t:this.bottom_5},{t:this.top_1},{t:this.top_5}]},1).to({state:[{t:this.hair_1},{t:this.hair_2},{t:this.hair_3},{t:this.hair_4},{t:this.hair_5}]},1).to({state:[{t:this.earrings_1},{t:this.earrings_2},{t:this.earrings_3},{t:this.earrings_4},{t:this.earrings_5},{t:this.glasses_1}]},1).wait(1));

	// decor
	this.instance = new lib.stick_mc();
	this.instance.setTransform(0,35);

	this.instance_1 = new lib.stick_mc();
	this.instance_1.setTransform(0,-170);

	this.instance_2 = new lib.shelf_mc();
	this.instance_2.setTransform(0,40);

	this.instance_3 = new lib.shelf_mc();
	this.instance_3.setTransform(0,180);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance,p:{y:35}}]}).to({state:[{t:this.instance_1},{t:this.instance,p:{y:35}}]},1).to({state:[{t:this.instance_1},{t:this.instance,p:{y:35}}]},1).to({state:[]},1).to({state:[{t:this.instance_3},{t:this.instance_2},{t:this.instance,p:{y:-130}}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-286.1,-188.4,562.7,484.9);
p.frameBounds = [rect, new cjs.Rectangle(-280.8,-186.5,564.2,482.6), new cjs.Rectangle(-288.6,-188,567.2,481.8), new cjs.Rectangle(-185,-220,390,480), new cjs.Rectangle(-245,-158,490,363)];


(lib.bodyDressupPanel_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// hero_5
	this.hero_5 = new lib.closet_mc();

	this.timeline.addTween(cjs.Tween.get(this.hero_5).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-286.1,-188.4,562.7,484.9);
p.frameBounds = [rect];


(lib.WelcomeScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.moreGames_btn = new lib.more_games_btn();
	this.moreGames_btn.setTransform(400,920);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(760,40,0.583,0.583);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(690.1,40.1,0.583,0.583,0,0,0,0.1,0.1);

	this.freeGames_mc = new lib.free_games_btn();
	this.freeGames_mc.setTransform(400,820,0.727,0.727);
	new cjs.ButtonHelper(this.freeGames_mc, 0, 1, 2, false, new lib.free_games_btn(), 3);

	this.credits_btn = new lib.credits_btn();
	this.credits_btn.setTransform(590,550,0.727,0.727);
	new cjs.ButtonHelper(this.credits_btn, 0, 1, 2, false, new lib.credits_btn(), 3);

	this.instruction_btn = new lib.instruction_btn();
	this.instruction_btn.setTransform(400,700);
	new cjs.ButtonHelper(this.instruction_btn, 0, 1, 2, false, new lib.instruction_btn(), 3);

	this.play_btn = new lib.play_btn();
	this.play_btn.setTransform(710,510);
	new cjs.ButtonHelper(this.play_btn, 0, 1, 2, false, new lib.play_btn(), 3);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(110,40);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.play_btn},{t:this.instruction_btn},{t:this.credits_btn},{t:this.freeGames_mc},{t:this.fullScreen_mc},{t:this.sound_mc},{t:this.moreGames_btn}]}).wait(1));

	// title
	this.instance = new lib.animation_title_mc();
	this.instance.setTransform(245,480);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// decor
	this.instance_1 = new lib.lower_shadow_mc();
	this.instance_1.setTransform(-200,400);
	this.instance_1.alpha = 0.5;
	this.instance_1.cache(-2,-2,1204,204);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// heroes
	this.instance_2 = new lib.heroes_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// bg
	this.instance_3 = new lib.background_1_img();
	this.instance_3.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-262.6,-190.8,1262.7,1191.9);
p.frameBounds = [rect];


(lib.SelectionScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.moreGames_btn = new lib.more_games_btn();
	this.moreGames_btn.setTransform(400,900);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(760,40,0.583,0.583);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(690.1,40.1,0.583,0.583,0,0,0,0.1,0.1);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(110,-50);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.fullScreen_mc},{t:this.sound_mc},{t:this.moreGames_btn}]}).wait(1));

	// locations
	this.locations_mc = new lib.locations_mc();
	this.locations_mc.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.locations_mc).wait(1));

	// decor
	this.instance = new lib.lower_shadow_mc();
	this.instance.setTransform(-200,400);
	this.instance.alpha = 0.398;
	this.instance.cache(-2,-2,1204,204);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.background_3_img();
	this.instance_1.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-262.6,-340,1262.7,1321);
p.frameBounds = [rect];


(lib.pumpkin_hero_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// foreground
	this.foreground = new lib.pumpkin_decor_front();
	this.foreground.setTransform(226.3,114);

	this.timeline.addTween(cjs.Tween.get(this.foreground).wait(1));

	// headdress
	this.headdress = new lib.hat_all();
	this.headdress.setTransform(99.3,-78);

	this.timeline.addTween(cjs.Tween.get(this.headdress).wait(1));

	// body
	this.instance = new lib.pam_body4();
	this.instance.setTransform(0.3,10.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// candle
	this.candle = new lib.pum_light_all();
	this.candle.setTransform(0.6,74.8);

	this.timeline.addTween(cjs.Tween.get(this.candle).wait(1));

	// behind
	this.behind = new lib.leaf_all();
	this.behind.setTransform(3.3,108);

	this.timeline.addTween(cjs.Tween.get(this.behind).wait(1));

	// accessory
	this.accessory = new lib.pumpkin_decor_back_all();
	this.accessory.setTransform(-172.7,-15);

	this.timeline.addTween(cjs.Tween.get(this.accessory).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-343.7,-197,687.5,394);
p.frameBounds = [rect];


(lib.pumpkin_hero_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// foreground
	this.foreground = new lib.pumpkin_decor_front();
	this.foreground.setTransform(226.3,114);

	this.timeline.addTween(cjs.Tween.get(this.foreground).wait(1));

	// headdress
	this.headdress = new lib.hat_all();
	this.headdress.setTransform(99.3,-78);

	this.timeline.addTween(cjs.Tween.get(this.headdress).wait(1));

	// body
	this.instance = new lib.pam_body3();
	this.instance.setTransform(0.3,10.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// candle
	this.candle = new lib.pum_light_all();
	this.candle.setTransform(0.6,74.8);

	this.timeline.addTween(cjs.Tween.get(this.candle).wait(1));

	// behind
	this.behind = new lib.leaf_all();
	this.behind.setTransform(3.3,108);

	this.timeline.addTween(cjs.Tween.get(this.behind).wait(1));

	// accessory
	this.accessory = new lib.pumpkin_decor_back_all();
	this.accessory.setTransform(-172.7,-15);

	this.timeline.addTween(cjs.Tween.get(this.accessory).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-343.7,-197,687.5,394);
p.frameBounds = [rect];


(lib.pumpkin_hero_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// foreground
	this.foreground = new lib.pumpkin_decor_front();
	this.foreground.setTransform(226.3,114);

	this.timeline.addTween(cjs.Tween.get(this.foreground).wait(1));

	// headdress
	this.headdress = new lib.hat_all();
	this.headdress.setTransform(99.3,-78);

	this.timeline.addTween(cjs.Tween.get(this.headdress).wait(1));

	// body
	this.instance = new lib.pam_body2();
	this.instance.setTransform(0.3,10.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// candle
	this.candle = new lib.pum_light_all();
	this.candle.setTransform(0.6,74.8);

	this.timeline.addTween(cjs.Tween.get(this.candle).wait(1));

	// behind
	this.behind = new lib.leaf_all();
	this.behind.setTransform(3.3,108);

	this.timeline.addTween(cjs.Tween.get(this.behind).wait(1));

	// accessory
	this.accessory = new lib.pumpkin_decor_back_all();
	this.accessory.setTransform(-172.7,-15);

	this.timeline.addTween(cjs.Tween.get(this.accessory).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-343.7,-197,687.5,394);
p.frameBounds = [rect];


(lib.pumpkin_hero_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// foreground
	this.foreground = new lib.pumpkin_decor_front();
	this.foreground.setTransform(226.3,114);

	this.timeline.addTween(cjs.Tween.get(this.foreground).wait(1));

	// headdress
	this.headdress = new lib.hat_all();
	this.headdress.setTransform(99.3,-78);

	this.timeline.addTween(cjs.Tween.get(this.headdress).wait(1));

	// body
	this.instance = new lib.pam_body1();
	this.instance.setTransform(0.3,10.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// candle
	this.candle = new lib.pum_light_all();
	this.candle.setTransform(0.6,74.8);

	this.timeline.addTween(cjs.Tween.get(this.candle).wait(1));

	// behind
	this.behind = new lib.leaf_all();
	this.behind.setTransform(3.3,108);

	this.timeline.addTween(cjs.Tween.get(this.behind).wait(1));

	// accessory
	this.accessory = new lib.pumpkin_decor_back_all();
	this.accessory.setTransform(-172.7,-15);

	this.timeline.addTween(cjs.Tween.get(this.accessory).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-343.7,-197,687.5,394);
p.frameBounds = [rect];


(lib.dressupPanel_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.prev_mc = new lib.prev_2_mc();
	this.prev_mc.setTransform(-210,30);

	this.next_mc = new lib.next_2_mc();
	this.next_mc.setTransform(210,30);

	this.set_1 = new lib.set_0_mc();
	this.set_1.setTransform(0,-450);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.set_1},{t:this.next_mc},{t:this.prev_mc}]}).wait(1));

	// body
	this.body_mc = new lib.bodyDressupPanel_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance = new lib.wardrobe_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-286.1,-500,562.7,796.5);
p.frameBounds = [rect];


(lib.body_heroes_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{location_1:0,location_2:1,location_3:2,location_4:3});

	// hero
	this.hero_1 = new lib.pumpkin_hero_1_mc();
	this.hero_1.setTransform(350,250);

	this.hero_2 = new lib.pumpkin_hero_2_mc();
	this.hero_2.setTransform(350,250);

	this.hero_3 = new lib.pumpkin_hero_3_mc();
	this.hero_3.setTransform(350,250);

	this.hero_4 = new lib.pumpkin_hero_4_mc();
	this.hero_4.setTransform(350,250);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.hero_1}]}).to({state:[{t:this.hero_2}]},1).to({state:[{t:this.hero_3}]},1).to({state:[{t:this.hero_4}]},1).wait(1));

	// decor
	this.instance = new lib.table_2_mc();
	this.instance.setTransform(350,485);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(4));

	// hero
	this.hero_5 = new lib.harley_mc();
	this.hero_5.setTransform(660,375);

	this.timeline.addTween(cjs.Tween.get(this.hero_5).wait(4));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(4,34,831.5,576);
p.frameBounds = [rect, rect, rect, rect];


(lib.quest_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// pointers
	this.pointer_2 = new lib.pointer_mc();
	this.pointer_2.setTransform(460,-80);

	this.pointer_1 = new lib.pointer_mc();
	this.pointer_1.setTransform(345,315,1,1,0,45,-135);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.pointer_1,p:{rotation:0,skewX:45,skewY:-135,x:345,y:315}},{t:this.pointer_2}]}).to({state:[{t:this.pointer_1,p:{rotation:135,skewX:0,skewY:0,x:570,y:420}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,skewX:0,skewY:0,x:340,y:-80}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:45,skewX:0,skewY:0,x:115,y:390}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,skewX:0,skewY:0,x:340,y:-80}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,skewX:45,skewY:-135,x:585,y:410}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,skewX:0,skewY:0,x:340,y:-80}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,skewX:0,skewY:0,x:340,y:-80}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,skewX:0,skewY:0,x:340,y:-80}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:-21,skewX:0,skewY:0,x:145,y:340}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:29,skewX:0,skewY:0,x:195,y:346}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,skewX:-45,skewY:135,x:490,y:168}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,skewX:0,skewY:0,x:340,y:-80}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,skewX:0,skewY:0,x:340,y:-80}},{t:this.pointer_2}]},1).wait(1));

	// arrows
	this.object_3 = new lib.arrow_15_mc();
	this.object_3.setTransform(397.4,193.3,1,1,0,135,-45,-36,-11.1);

	this.object_7 = new lib.arrow_16_mc();
	this.object_7.setTransform(302.5,255,1,1,0,0,0,-32.5,0);

	this.object_8 = new lib.arrow_17_mc();
	this.object_8.setTransform(477.5,255,1,1,0,0,180,-32.5,0);

	this.object_9 = new lib.arrow_18_mc();
	this.object_9.setTransform(397.4,353.3,1,1,0,135,-45,-36,-11.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.object_3}]},2).to({state:[]},1).to({state:[{t:this.object_7}]},3).to({state:[{t:this.object_8}]},1).to({state:[{t:this.object_9}]},1).to({state:[]},1).wait(5));

	// indicator
	this.instance = new lib.hint_mc();
	this.instance.setTransform(382,-260,0.868,0.867);

	this.indicator_mc = new lib.indicator_mc();
	this.indicator_mc.setTransform(382,-160);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]}).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:393,y:520}},{t:this.instance,p:{x:393,y:75}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]},1).wait(1));

	// tools
	this.dressupPanel_13_mc = new lib.dressupPanel_1_mc();
	this.dressupPanel_13_mc.setTransform(320,510);

	this.dressupPanel_14_mc = new lib.dressupPanel_2_mc();
	this.dressupPanel_14_mc.setTransform(260,325);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.dressupPanel_13_mc}]},12).to({state:[{t:this.dressupPanel_14_mc}]},1).wait(1));

	// objects
	this.object_1 = new lib.object_1_mc();
	this.object_1.setTransform(275,275);

	this.object_2 = new lib.object_2_mc();
	this.object_2.setTransform(525,430);

	this.object_4 = new lib.object_4_mc();
	this.object_4.setTransform(210,415);

	this.object_5 = new lib.object_5_mc();
	this.object_5.setTransform(395,260);

	this.object_6 = new lib.object_6_mc();
	this.object_6.setTransform(550,415);

	this.object_10 = new lib.object_10_mc();
	this.object_10.setTransform(165,330);

	this.object_11 = new lib.object_11_mc();
	this.object_11.setTransform(390,330);

	this.object_12 = new lib.object_12_mc();
	this.object_12.setTransform(395,180);

	this.hero_4 = new lib.pumpkin_hero_4_mc();
	this.hero_4.setTransform(400,240);

	this.hero_5 = new lib.harley_mc();
	this.hero_5.setTransform(625,375);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.object_1}]}).to({state:[{t:this.object_2}]},1).to({state:[]},1).to({state:[{t:this.object_4}]},1).to({state:[{t:this.object_5}]},1).to({state:[{t:this.object_6}]},1).to({state:[]},1).to({state:[{t:this.object_10}]},3).to({state:[{t:this.object_11}]},1).to({state:[{t:this.object_12}]},1).to({state:[{t:this.hero_4}]},1).to({state:[{t:this.hero_5}]},1).wait(1));

	// objects
	this.instance_1 = new lib.animation4_1();
	this.instance_1.setTransform(400,300);

	this.subject_2 = new lib.animation4_3();
	this.subject_2.setTransform(400,300);

	this.subject_3 = new lib.animation4_5();
	this.subject_3.setTransform(400,300);

	this.subject_4 = new lib.animation4_7();
	this.subject_4.setTransform(400,300);

	this.subject_5 = new lib.animation4_8();
	this.subject_5.setTransform(400,300);

	this.subject_6 = new lib.animation4_11();
	this.subject_6.setTransform(400,300);

	this.subject_7 = new lib.animation4_13();
	this.subject_7.setTransform(400,300);

	this.subject_8 = new lib.animation4_15();
	this.subject_8.setTransform(400,300);

	this.subject_9 = new lib.animation4_17();
	this.subject_9.setTransform(400,300);

	this.subject_10 = new lib.animation4_19();
	this.subject_10.setTransform(400,300);

	this.subject_11 = new lib.animation4_21();
	this.subject_11.setTransform(400,300);

	this.subject_12 = new lib.animation4_23();
	this.subject_12.setTransform(400,300);

	this.instance_2 = new lib.table_2_mc();
	this.instance_2.setTransform(400,480);

	this.instance_3 = new lib.icon5_img();
	this.instance_3.setTransform(662,700,0.88,0.88);

	this.instance_4 = new lib.icon4_img();
	this.instance_4.setTransform(510,700,0.88,0.88);

	this.instance_5 = new lib.icon3_img();
	this.instance_5.setTransform(363,696,0.88,0.88);

	this.instance_6 = new lib.icon2_img();
	this.instance_6.setTransform(216,700,0.88,0.88);

	this.instance_7 = new lib.icon1_img();
	this.instance_7.setTransform(67,700,0.88,0.88);

	this.instance_8 = new lib.background_1_mc();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1}]}).to({state:[{t:this.subject_2}]},1).to({state:[{t:this.subject_3}]},1).to({state:[{t:this.subject_4}]},1).to({state:[{t:this.subject_5}]},1).to({state:[{t:this.subject_6}]},1).to({state:[{t:this.subject_7}]},1).to({state:[{t:this.subject_8}]},1).to({state:[{t:this.subject_9}]},1).to({state:[{t:this.subject_10}]},1).to({state:[{t:this.subject_11}]},1).to({state:[{t:this.subject_12}]},1).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]},1).to({state:[{t:this.instance_8}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-329.4,1200,929.9);
p.frameBounds = [rect, new cjs.Rectangle(54,-329.4,699,929.9), new cjs.Rectangle(1.9,-329.4,751.1,929.9), new cjs.Rectangle(-7.3,-329.4,760.4,929.9), new cjs.Rectangle(54,-139,699,739.5), new cjs.Rectangle(54,-329.4,699,929.9), new cjs.Rectangle(17,-329.4,736,929.9), new cjs.Rectangle(-17.7,-329.4,770.8,929.9), new cjs.Rectangle(-179.9,-329.4,1123.6,1011.2), new cjs.Rectangle(19.3,-329.4,733.7,929.9), rect=new cjs.Rectangle(54,-329.4,699,929.9), rect, new cjs.Rectangle(16,-329.4,778,1161.4), new cjs.Rectangle(-200,-329.4,1200,950.9)];


(lib.quest_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// pointers
	this.pointer_2 = new lib.pointer_mc();
	this.pointer_2.setTransform(460,-80);

	this.pointer_1 = new lib.pointer_mc();
	this.pointer_1.setTransform(220,210,1,1,45);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.pointer_1,p:{x:220,y:210,rotation:45,regX:0,regY:0,skewX:0,skewY:0}},{t:this.pointer_2}]}).to({state:[{t:this.pointer_1,p:{x:430,y:430,rotation:45,regX:0,regY:0,skewX:0,skewY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{x:340,y:-80,rotation:0,regX:0,regY:0,skewX:0,skewY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{x:195,y:411,rotation:45,regX:0,regY:0,skewX:0,skewY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{x:340,y:-80,rotation:0,regX:0,regY:0,skewX:0,skewY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{x:460,y:430,rotation:45,regX:0,regY:0,skewX:0,skewY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{x:340,y:-80,rotation:0,regX:0,regY:0,skewX:0,skewY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{x:340,y:-80,rotation:0,regX:0,regY:0,skewX:0,skewY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{x:340,y:-80,rotation:0,regX:0,regY:0,skewX:0,skewY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{x:340,y:-80,rotation:0,regX:0,regY:0,skewX:0,skewY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{x:150,y:340.2,rotation:-18.3,regX:-0.1,regY:0.1,skewX:0,skewY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{x:195.1,y:347.2,rotation:32,regX:0.1,regY:0.1,skewX:0,skewY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{x:490,y:168,rotation:0,regX:0,regY:0,skewX:-45,skewY:135}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{x:340,y:-80,rotation:0,regX:0,regY:0,skewX:0,skewY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{x:340,y:-80,rotation:0,regX:0,regY:0,skewX:0,skewY:0}},{t:this.pointer_2}]},1).wait(1));

	// arrows
	this.object_3 = new lib.arrow_10_mc();
	this.object_3.setTransform(397.4,193.3,1,1,0,135,-45,-36,-11.1);

	this.object_7 = new lib.arrow_11_mc();
	this.object_7.setTransform(297.5,240,1,1,0,0,0,-32.5,0);

	this.object_8 = new lib.arrow_12_mc();
	this.object_8.setTransform(482.5,240,1,1,0,0,180,-32.5,0);

	this.object_9 = new lib.arrow_13_mc();
	this.object_9.setTransform(390.1,291.6,0.722,0.722,90,0,0,-32.5,-0.1);

	this.object_10 = new lib.arrow_14_mc();
	this.object_10.setTransform(397.4,353.3,1,1,0,135,-45,-36,-11.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.object_3}]},2).to({state:[]},1).to({state:[{t:this.object_7}]},3).to({state:[{t:this.object_8}]},1).to({state:[{t:this.object_9}]},1).to({state:[{t:this.object_10}]},1).to({state:[]},1).wait(5));

	// indicator
	this.instance = new lib.hint_mc();
	this.instance.setTransform(382,-260,0.868,0.867);

	this.indicator_mc = new lib.indicator_mc();
	this.indicator_mc.setTransform(382,-160);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]}).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:393,y:515}},{t:this.instance,p:{x:393,y:80}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]},1).wait(1));

	// tools
	this.dressupPanel_14_mc = new lib.dressupPanel_1_mc();
	this.dressupPanel_14_mc.setTransform(320,510);

	this.dressupPanel_15_mc = new lib.dressupPanel_2_mc();
	this.dressupPanel_15_mc.setTransform(260,325);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.dressupPanel_14_mc}]},13).to({state:[{t:this.dressupPanel_15_mc}]},1).wait(1));

	// objects
	this.object_1 = new lib.object_1_mc();
	this.object_1.setTransform(275,275);

	this.object_2 = new lib.object_2_mc();
	this.object_2.setTransform(525,430);

	this.object_4 = new lib.object_4_mc();
	this.object_4.setTransform(210,415);

	this.object_5 = new lib.object_5_mc();
	this.object_5.setTransform(395,260);

	this.object_6 = new lib.object_6_mc();
	this.object_6.setTransform(550,415);

	this.object_11 = new lib.object_10_mc();
	this.object_11.setTransform(165,330);

	this.object_12 = new lib.object_11_mc();
	this.object_12.setTransform(390,330);

	this.object_13 = new lib.object_12_mc();
	this.object_13.setTransform(395,180);

	this.hero_3 = new lib.pumpkin_hero_3_mc();
	this.hero_3.setTransform(400,240);

	this.hero_5 = new lib.harley_mc();
	this.hero_5.setTransform(625,375);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.object_1}]}).to({state:[{t:this.object_2}]},1).to({state:[]},1).to({state:[{t:this.object_4}]},1).to({state:[{t:this.object_5}]},1).to({state:[{t:this.object_6}]},1).to({state:[]},1).to({state:[{t:this.object_11}]},4).to({state:[{t:this.object_12}]},1).to({state:[{t:this.object_13}]},1).to({state:[{t:this.hero_3}]},1).to({state:[{t:this.hero_5}]},1).wait(1));

	// objects
	this.instance_1 = new lib.animation3_1();
	this.instance_1.setTransform(400,300);

	this.subject_2 = new lib.animation3_3();
	this.subject_2.setTransform(400,300);

	this.subject_3 = new lib.animation3_5();
	this.subject_3.setTransform(400,300);

	this.subject_4 = new lib.animation3_7();
	this.subject_4.setTransform(400,300);

	this.subject_5 = new lib.animation3_8();
	this.subject_5.setTransform(400,300);

	this.subject_6 = new lib.animation3_11();
	this.subject_6.setTransform(400,300);

	this.subject_7 = new lib.animation3_13();
	this.subject_7.setTransform(400,300);

	this.subject_8 = new lib.animation3_15();
	this.subject_8.setTransform(400,300);

	this.subject_9 = new lib.animation3_17();
	this.subject_9.setTransform(400,300);

	this.subject_10 = new lib.animation3_19();
	this.subject_10.setTransform(400,300);

	this.subject_11 = new lib.animation3_21();
	this.subject_11.setTransform(400,300);

	this.subject_12 = new lib.animation3_23();
	this.subject_12.setTransform(400,300);

	this.subject_13 = new lib.animation3_25();
	this.subject_13.setTransform(400,300);

	this.instance_2 = new lib.table_2_mc();
	this.instance_2.setTransform(400,480);

	this.instance_3 = new lib.icon5_img();
	this.instance_3.setTransform(662,700,0.88,0.88);

	this.instance_4 = new lib.icon4_img();
	this.instance_4.setTransform(510,700,0.88,0.88);

	this.instance_5 = new lib.icon3_img();
	this.instance_5.setTransform(363,696,0.88,0.88);

	this.instance_6 = new lib.icon2_img();
	this.instance_6.setTransform(216,700,0.88,0.88);

	this.instance_7 = new lib.icon1_img();
	this.instance_7.setTransform(67,700,0.88,0.88);

	this.instance_8 = new lib.background_1_mc();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1}]}).to({state:[{t:this.subject_2}]},1).to({state:[{t:this.subject_3}]},1).to({state:[{t:this.subject_4}]},1).to({state:[{t:this.subject_5}]},1).to({state:[{t:this.subject_6}]},1).to({state:[{t:this.subject_7}]},1).to({state:[{t:this.subject_8}]},1).to({state:[{t:this.subject_9}]},1).to({state:[{t:this.subject_10}]},1).to({state:[{t:this.subject_11}]},1).to({state:[{t:this.subject_12}]},1).to({state:[{t:this.subject_13}]},1).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]},1).to({state:[{t:this.instance_8}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-329.4,1200,929.9);
p.frameBounds = [rect, new cjs.Rectangle(54,-329.4,699,929.9), new cjs.Rectangle(1.9,-329.4,751.1,929.9), new cjs.Rectangle(54,-329.4,699,929.9), new cjs.Rectangle(54,-139,699,739.5), new cjs.Rectangle(54,-329.4,699,929.9), new cjs.Rectangle(17,-329.4,736,929.9), new cjs.Rectangle(-4.9,-329.4,757.9,929.9), new cjs.Rectangle(54,-329.4,699,929.9), new cjs.Rectangle(-204,-329.4,1233.9,953.4), new cjs.Rectangle(25.1,-329.4,727.9,929.9), rect=new cjs.Rectangle(54,-329.4,699,929.9), rect, new cjs.Rectangle(16,-329.4,778,1161.4), new cjs.Rectangle(-200,-329.4,1200,950.9)];


(lib.quest_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// pointers
	this.pointer_2 = new lib.pointer_mc();
	this.pointer_2.setTransform(460,-80);

	this.pointer_1 = new lib.pointer_mc();
	this.pointer_1.setTransform(370,200,1,1,0,-45,135);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.pointer_1,p:{rotation:0,skewX:-45,skewY:135,x:370,y:200}},{t:this.pointer_2}]}).to({state:[{t:this.pointer_1,p:{rotation:45,skewX:0,skewY:0,x:430,y:430}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,skewX:0,skewY:0,x:340,y:-80}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,skewX:-45,skewY:135,x:205,y:400}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,skewX:0,skewY:0,x:340,y:-80}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:45,skewX:0,skewY:0,x:460,y:430}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,skewX:0,skewY:0,x:340,y:-80}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,skewX:0,skewY:0,x:340,y:-80}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,skewX:0,skewY:0,x:340,y:-80}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,skewX:0,skewY:0,x:340,y:-80}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,skewX:0,skewY:0,x:145,y:340}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:32.3,skewX:0,skewY:0,x:195,y:345}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,skewX:-45,skewY:135,x:520,y:160}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,skewX:0,skewY:0,x:340,y:-80}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,skewX:0,skewY:0,x:340,y:-80}},{t:this.pointer_2}]},1).wait(1));

	// arrows
	this.object_3 = new lib.arrow_5_mc();
	this.object_3.setTransform(392.4,193.3,1,1,0,135,-45,-36,-11.1);

	this.object_7 = new lib.arrow_6_mc();
	this.object_7.setTransform(297.5,250,1,1,0,0,0,-32.5,0);

	this.object_8 = new lib.arrow_7_mc();
	this.object_8.setTransform(487.5,250,1,1,0,0,180,-32.5,0);

	this.object_9 = new lib.arrow_8_mc();
	this.object_9.setTransform(388,292.5,0.678,0.678,45,0,0,-36,-11);

	this.object_10 = new lib.arrow_9_mc();
	this.object_10.setTransform(392.4,358.3,1,1,0,135,-45,-36,-11.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.object_3}]},2).to({state:[]},1).to({state:[{t:this.object_7}]},3).to({state:[{t:this.object_8}]},1).to({state:[{t:this.object_9}]},1).to({state:[{t:this.object_10}]},1).to({state:[]},1).wait(5));

	// indicator
	this.instance = new lib.hint_mc();
	this.instance.setTransform(382,-260,0.868,0.867);

	this.indicator_mc = new lib.indicator_mc();
	this.indicator_mc.setTransform(382,-160);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]}).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:390,y:520}},{t:this.instance,p:{x:390,y:75}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]},1).wait(1));

	// tools
	this.dressupPanel_14_mc = new lib.dressupPanel_1_mc();
	this.dressupPanel_14_mc.setTransform(320,510);

	this.dressupPanel_15_mc = new lib.dressupPanel_2_mc();
	this.dressupPanel_15_mc.setTransform(260,325);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.dressupPanel_14_mc}]},13).to({state:[{t:this.dressupPanel_15_mc}]},1).wait(1));

	// objects
	this.object_1 = new lib.object_1_mc();
	this.object_1.setTransform(275,275);

	this.object_2 = new lib.object_2_mc();
	this.object_2.setTransform(525,430);

	this.object_4 = new lib.object_4_mc();
	this.object_4.setTransform(210,415);

	this.object_5 = new lib.object_5_mc();
	this.object_5.setTransform(395,260);

	this.object_6 = new lib.object_6_mc();
	this.object_6.setTransform(550,415);

	this.object_11 = new lib.object_10_mc();
	this.object_11.setTransform(165,330);

	this.object_12 = new lib.object_11_mc();
	this.object_12.setTransform(390,330);

	this.object_13 = new lib.object_12_mc();
	this.object_13.setTransform(395,180);

	this.hero_2 = new lib.pumpkin_hero_2_mc();
	this.hero_2.setTransform(400,240);

	this.hero_5 = new lib.harley_mc();
	this.hero_5.setTransform(625,375);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.object_1}]}).to({state:[{t:this.object_2}]},1).to({state:[]},1).to({state:[{t:this.object_4}]},1).to({state:[{t:this.object_5}]},1).to({state:[{t:this.object_6}]},1).to({state:[]},1).to({state:[{t:this.object_11}]},4).to({state:[{t:this.object_12}]},1).to({state:[{t:this.object_13}]},1).to({state:[{t:this.hero_2}]},1).to({state:[{t:this.hero_5}]},1).wait(1));

	// objects
	this.instance_1 = new lib.animation2_1();
	this.instance_1.setTransform(400,300);

	this.subject_2 = new lib.animation2_3();
	this.subject_2.setTransform(400,300);

	this.subject_3 = new lib.animation2_5();
	this.subject_3.setTransform(400,300);

	this.subject_4 = new lib.animation2_7();
	this.subject_4.setTransform(400,300);

	this.subject_5 = new lib.animation2_8();
	this.subject_5.setTransform(400,300);

	this.subject_6 = new lib.animation2_11();
	this.subject_6.setTransform(400,300);

	this.subject_7 = new lib.animation2_13();
	this.subject_7.setTransform(400,300);

	this.subject_8 = new lib.animation2_15();
	this.subject_8.setTransform(400,300);

	this.subject_9 = new lib.animation2_17();
	this.subject_9.setTransform(400,300);

	this.subject_10 = new lib.animation2_19();
	this.subject_10.setTransform(400,300);

	this.subject_11 = new lib.animation2_21();
	this.subject_11.setTransform(400,300);

	this.subject_12 = new lib.animation2_23();
	this.subject_12.setTransform(400,300);

	this.subject_13 = new lib.animation2_25();
	this.subject_13.setTransform(400,300);

	this.instance_2 = new lib.table_2_mc();
	this.instance_2.setTransform(400,480);

	this.instance_3 = new lib.icon5_img();
	this.instance_3.setTransform(662,700,0.88,0.88);

	this.instance_4 = new lib.icon4_img();
	this.instance_4.setTransform(510,700,0.88,0.88);

	this.instance_5 = new lib.icon3_img();
	this.instance_5.setTransform(363,696,0.88,0.88);

	this.instance_6 = new lib.icon2_img();
	this.instance_6.setTransform(216,700,0.88,0.88);

	this.instance_7 = new lib.icon1_img();
	this.instance_7.setTransform(67,700,0.88,0.88);

	this.instance_8 = new lib.background_1_mc();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1}]}).to({state:[{t:this.subject_2}]},1).to({state:[{t:this.subject_3}]},1).to({state:[{t:this.subject_4}]},1).to({state:[{t:this.subject_5}]},1).to({state:[{t:this.subject_6}]},1).to({state:[{t:this.subject_7}]},1).to({state:[{t:this.subject_8}]},1).to({state:[{t:this.subject_9}]},1).to({state:[{t:this.subject_10}]},1).to({state:[{t:this.subject_11}]},1).to({state:[{t:this.subject_12}]},1).to({state:[{t:this.subject_13}]},1).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]},1).to({state:[{t:this.instance_8}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-329.4,1200,929.9);
p.frameBounds = [rect, new cjs.Rectangle(54,-329.4,699,929.9), new cjs.Rectangle(1.9,-329.4,751.1,929.9), new cjs.Rectangle(54,-329.4,699,929.9), new cjs.Rectangle(54,-139,699,739.5), new cjs.Rectangle(54,-329.4,699,929.9), new cjs.Rectangle(17,-329.4,736,929.9), new cjs.Rectangle(54,-329.4,744.2,929.9), new cjs.Rectangle(50.1,-329.4,702.9,929.9), new cjs.Rectangle(-82,-329.4,999.7,1005.2), new cjs.Rectangle(33,-329.4,720,929.9), rect=new cjs.Rectangle(54,-329.4,699,929.9), rect, new cjs.Rectangle(16,-329.4,778,1161.4), new cjs.Rectangle(-200,-329.4,1200,950.9)];


(lib.quest_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// pointers
	this.pointer_2 = new lib.pointer_mc();
	this.pointer_2.setTransform(460,-80);

	this.pointer_1 = new lib.pointer_mc();
	this.pointer_1.setTransform(385,230,1,1,0,-31.5,148.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.pointer_1,p:{rotation:0,skewX:-31.5,skewY:148.5,x:385,y:230}},{t:this.pointer_2,p:{skewY:0,x:460,y:-80}}]}).to({state:[{t:this.pointer_1,p:{rotation:45,skewX:0,skewY:0,x:440,y:435}},{t:this.pointer_2,p:{skewY:0,x:460,y:-80}}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,skewX:0,skewY:0,x:340,y:-80}},{t:this.pointer_2,p:{skewY:0,x:460,y:-80}}]},1).to({state:[{t:this.pointer_1,p:{rotation:67,skewX:0,skewY:0,x:180,y:395}},{t:this.pointer_2,p:{skewY:180,x:-135.9,y:-95}}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,skewX:0,skewY:0,x:340,y:-80}},{t:this.pointer_2,p:{skewY:0,x:460,y:-80}}]},1).to({state:[{t:this.pointer_1,p:{rotation:45,skewX:0,skewY:0,x:460,y:430}},{t:this.pointer_2,p:{skewY:0,x:460,y:-80}}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,skewX:0,skewY:0,x:340,y:-80}},{t:this.pointer_2,p:{skewY:0,x:460,y:-80}}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,skewX:0,skewY:0,x:340,y:-80}},{t:this.pointer_2,p:{skewY:0,x:460,y:-80}}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,skewX:0,skewY:0,x:340,y:-80}},{t:this.pointer_2,p:{skewY:0,x:460,y:-80}}]},1).to({state:[{t:this.pointer_1,p:{rotation:45,skewX:0,skewY:0,x:150,y:310}},{t:this.pointer_2,p:{skewY:0,x:460,y:-80}}]},1).to({state:[{t:this.pointer_1,p:{rotation:45,skewX:0,skewY:0,x:195,y:346}},{t:this.pointer_2,p:{skewY:0,x:460,y:-80}}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,skewX:-45,skewY:135,x:490,y:170}},{t:this.pointer_2,p:{skewY:0,x:460,y:-80}}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,skewX:0,skewY:0,x:340,y:-80}},{t:this.pointer_2,p:{skewY:0,x:460,y:-80}}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,skewX:0,skewY:0,x:340,y:-80}},{t:this.pointer_2,p:{skewY:0,x:460,y:-80}}]},1).wait(1));

	// arrows
	this.object_3 = new lib.arrow_1_mc();
	this.object_3.setTransform(392.4,193.3,1,1,0,135,-45,-36,-11.1);

	this.object_7 = new lib.arrow_2_mc();
	this.object_7.setTransform(297.5,250,1,1,0,0,0,-32.5,0);

	this.object_8 = new lib.arrow_3_mc();
	this.object_8.setTransform(487.5,250,1,1,0,0,180,-32.5,0);

	this.object_9 = new lib.arrow_4_mc();
	this.object_9.setTransform(397.4,353.3,1,1,0,135,-45,-36,-11.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.object_3}]},2).to({state:[]},1).to({state:[{t:this.object_7}]},3).to({state:[{t:this.object_8}]},1).to({state:[{t:this.object_9}]},1).to({state:[]},1).wait(5));

	// indicator
	this.instance = new lib.hint_mc();
	this.instance.setTransform(382,-260,0.868,0.867);

	this.indicator_mc = new lib.indicator_mc();
	this.indicator_mc.setTransform(382,-160);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]}).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:393,y:515}},{t:this.instance,p:{x:393,y:85}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]},1).wait(1));

	// tools
	this.dressupPanel_13_mc = new lib.dressupPanel_1_mc();
	this.dressupPanel_13_mc.setTransform(320,510);

	this.dressupPanel_14_mc = new lib.dressupPanel_2_mc();
	this.dressupPanel_14_mc.setTransform(260,325);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.dressupPanel_13_mc}]},12).to({state:[{t:this.dressupPanel_14_mc}]},1).wait(1));

	// objects
	this.object_1 = new lib.object_1_mc();
	this.object_1.setTransform(275,275);

	this.object_2 = new lib.object_2_mc();
	this.object_2.setTransform(525,430);

	this.object_4 = new lib.object_4_mc();
	this.object_4.setTransform(210,415);

	this.object_5 = new lib.object_5_mc();
	this.object_5.setTransform(395,260);

	this.object_6 = new lib.object_6_mc();
	this.object_6.setTransform(550,415);

	this.object_10 = new lib.object_10_mc();
	this.object_10.setTransform(165,330);

	this.object_11 = new lib.object_11_mc();
	this.object_11.setTransform(390,330);

	this.object_12 = new lib.object_12_mc();
	this.object_12.setTransform(395,180);

	this.hero_1 = new lib.pumpkin_hero_1_mc();
	this.hero_1.setTransform(400,240);

	this.hero_5 = new lib.harley_mc();
	this.hero_5.setTransform(625,375);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.object_1}]}).to({state:[{t:this.object_2}]},1).to({state:[]},1).to({state:[{t:this.object_4}]},1).to({state:[{t:this.object_5}]},1).to({state:[{t:this.object_6}]},1).to({state:[]},1).to({state:[{t:this.object_10}]},3).to({state:[{t:this.object_11}]},1).to({state:[{t:this.object_12}]},1).to({state:[{t:this.hero_1}]},1).to({state:[{t:this.hero_5}]},1).wait(1));

	// objects
	this.instance_1 = new lib.animation1_1();
	this.instance_1.setTransform(400,300);

	this.subject_2 = new lib.animation1_3();
	this.subject_2.setTransform(400,300);

	this.subject_3 = new lib.animation1_5();
	this.subject_3.setTransform(400,300);

	this.subject_4 = new lib.animation1_7();
	this.subject_4.setTransform(400,300);

	this.subject_5 = new lib.animation1_8();
	this.subject_5.setTransform(400,300);

	this.subject_6 = new lib.animation1_11();
	this.subject_6.setTransform(400,300);

	this.subject_7 = new lib.animation1_13();
	this.subject_7.setTransform(400,300);

	this.subject_8 = new lib.animation1_15();
	this.subject_8.setTransform(400,300);

	this.subject_9 = new lib.animation1_17();
	this.subject_9.setTransform(400,300);

	this.subject_10 = new lib.animation1_19();
	this.subject_10.setTransform(400,300);

	this.subject_11 = new lib.animation1_21();
	this.subject_11.setTransform(400,300);

	this.subject_12 = new lib.animation1_23();
	this.subject_12.setTransform(400,300);

	this.instance_2 = new lib.table_2_mc();
	this.instance_2.setTransform(400,480);

	this.instance_3 = new lib.background_1_mc();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1}]}).to({state:[{t:this.subject_2}]},1).to({state:[{t:this.subject_3}]},1).to({state:[{t:this.subject_4}]},1).to({state:[{t:this.subject_5}]},1).to({state:[{t:this.subject_6}]},1).to({state:[{t:this.subject_7}]},1).to({state:[{t:this.subject_8}]},1).to({state:[{t:this.subject_9}]},1).to({state:[{t:this.subject_10}]},1).to({state:[{t:this.subject_11}]},1).to({state:[{t:this.subject_12}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-329.4,1200,929.9);
p.frameBounds = [rect, new cjs.Rectangle(54,-329.4,699,929.9), new cjs.Rectangle(1.9,-329.4,751.1,929.9), new cjs.Rectangle(-143.9,-329.4,897,929.9), new cjs.Rectangle(54,-139,699,739.5), new cjs.Rectangle(54,-329.4,699,929.9), new cjs.Rectangle(17,-329.4,736,929.9), new cjs.Rectangle(54,-329.4,750.7,929.9), new cjs.Rectangle(-116,-329.4,1076.9,1019.4), new cjs.Rectangle(27.7,-329.4,725.4,929.9), rect=new cjs.Rectangle(54,-329.4,699,929.9), rect, new cjs.Rectangle(16,-329.4,737,934.4), new cjs.Rectangle(-200,-329.4,1200,950.9)];


(lib.LocationScreen_4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.next_btn = new lib.next_btn();
	this.next_btn.setTransform(700,510,0.875,0.875);
	new cjs.ButtonHelper(this.next_btn, 0, 1, 2, false, new lib.next_btn(), 3);

	this.moreGames_btn = new lib.more_games_btn();
	this.moreGames_btn.setTransform(400,900,0.875,0.875);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(760,40,0.583,0.583);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(690.1,40.1,0.583,0.583,0,0,0,0.1,0.1);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(110,-50);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.fullScreen_mc},{t:this.sound_mc},{t:this.moreGames_btn},{t:this.next_btn}]}).wait(1));

	// body
	this.body_mc = new lib.quest_4_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance = new lib.background_2_img();
	this.instance.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-262.6,-329.4,1262.7,1300.3);
p.frameBounds = [rect];


(lib.LocationScreen_3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.next_btn = new lib.next_btn();
	this.next_btn.setTransform(700,510,0.875,0.875);
	new cjs.ButtonHelper(this.next_btn, 0, 1, 2, false, new lib.next_btn(), 3);

	this.moreGames_btn = new lib.more_games_btn();
	this.moreGames_btn.setTransform(400,900,0.875,0.875);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(760,40,0.583,0.583);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(690.1,40.1,0.583,0.583,0,0,0,0.1,0.1);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(110,-50);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.fullScreen_mc},{t:this.sound_mc},{t:this.moreGames_btn},{t:this.next_btn}]}).wait(1));

	// body
	this.body_mc = new lib.quest_3_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance = new lib.background_2_img();
	this.instance.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-262.6,-329.4,1262.7,1300.3);
p.frameBounds = [rect];


(lib.LocationScreen_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.next_btn = new lib.next_btn();
	this.next_btn.setTransform(700,510,0.875,0.875);
	new cjs.ButtonHelper(this.next_btn, 0, 1, 2, false, new lib.next_btn(), 3);

	this.moreGames_btn = new lib.more_games_btn();
	this.moreGames_btn.setTransform(400,900,0.875,0.875);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(760,40,0.583,0.583);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(690.1,40.1,0.583,0.583,0,0,0,0.1,0.1);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(110,-50);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.fullScreen_mc},{t:this.sound_mc},{t:this.moreGames_btn},{t:this.next_btn}]}).wait(1));

	// body
	this.body_mc = new lib.quest_2_mc();
	this.body_mc.setTransform(-1,0,1,1,0,0,0,-1,0);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance = new lib.background_2_img();
	this.instance.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-262.6,-329.4,1262.7,1300.3);
p.frameBounds = [rect];


(lib.LocationScreen_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.next_btn = new lib.next_btn();
	this.next_btn.setTransform(700,510,0.875,0.875);
	new cjs.ButtonHelper(this.next_btn, 0, 1, 2, false, new lib.next_btn(), 3);

	this.moreGames_btn = new lib.more_games_btn();
	this.moreGames_btn.setTransform(400,900,0.875,0.875);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(760,40,0.583,0.583);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(690.1,40.1,0.583,0.583,0,0,0,0.1,0.1);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(110,-50);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.fullScreen_mc},{t:this.sound_mc},{t:this.moreGames_btn},{t:this.next_btn}]}).wait(1));

	// body
	this.body_mc = new lib.quest_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance = new lib.background_2_img();
	this.instance.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-262.6,-329.4,1262.7,1300.3);
p.frameBounds = [rect];


(lib.heroes_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// heroes
	this.container_mc = new lib.body_heroes_mc();

	this.timeline.addTween(cjs.Tween.get(this.container_mc).wait(4));

	// bg
	this.instance = new lib.background_2_img();
	this.instance.setTransform(-200,0);

	this.instance_1 = new lib.background_3_img();
	this.instance_1.setTransform(-200,0);

	this.instance_2 = new lib.background_4_img();
	this.instance_2.setTransform(-200,0);

	this.instance_3 = new lib.background_5_img();
	this.instance_3.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,610);
p.frameBounds = [rect, rect, rect, rect];


(lib.photoContainer_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// logo
	this.logo_btn = new lib.logotype_mc();
	this.logo_btn.setTransform(100,575.1,0.529,0.529,0,0,0,0,0.1);

	this.timeline.addTween(cjs.Tween.get(this.logo_btn).wait(1));

	// heroes
	this.heroes_mc = new lib.heroes_mc();

	this.timeline.addTween(cjs.Tween.get(this.heroes_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,610);
p.frameBounds = [rect];


(lib.ResultScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// filters
	this.filters_animation_mc = new lib.filters_animation_mc();
	this.filters_animation_mc.setTransform(0,600);

	this.timeline.addTween(cjs.Tween.get(this.filters_animation_mc).wait(1));

	// btn
	this.facebook_btn = new lib.facebook_btn();
	this.facebook_btn.setTransform(100,700);
	new cjs.ButtonHelper(this.facebook_btn, 0, 1, 2, false, new lib.facebook_btn(), 3);

	this.freeGames_mc = new lib.free_games_btn();
	this.freeGames_mc.setTransform(580,700,0.727,0.727);
	new cjs.ButtonHelper(this.freeGames_mc, 0, 1, 2, false, new lib.free_games_btn(), 3);

	this.photo_btn = new lib.photo_btn();
	this.photo_btn.setTransform(700,500);
	new cjs.ButtonHelper(this.photo_btn, 0, 1, 2, false, new lib.photo_btn(), 3);

	this.playAgain_btn = new lib.again_btn();
	this.playAgain_btn.setTransform(100,500);
	new cjs.ButtonHelper(this.playAgain_btn, 0, 1, 2, false, new lib.again_btn(), 3);

	this.next_mc = new lib.next_mc();
	this.next_mc.setTransform(480,540);

	this.prev_mc = new lib.prev_mc();
	this.prev_mc.setTransform(320,540);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(760,40,0.583,0.583);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(690.1,40.1,0.583,0.583,0,0,0,0.1,0.1);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(110,40);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.fullScreen_mc},{t:this.sound_mc},{t:this.prev_mc},{t:this.next_mc},{t:this.playAgain_btn},{t:this.photo_btn},{t:this.freeGames_mc},{t:this.facebook_btn}]}).wait(1));

	// banners
	this.banner_2_mc = new lib.banner_2_mc();
	this.banner_2_mc.setTransform(720,-200,0.923,0.923);

	this.banner_1_mc = new lib.banner_1_mc();
	this.banner_1_mc.setTransform(80,-200,0.923,0.923);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.banner_1_mc},{t:this.banner_2_mc}]}).wait(1));

	// decor
	this.instance = new lib.lower_shadow_mc();
	this.instance.setTransform(-200,400);
	this.instance.alpha = 0.199;
	this.instance.cache(-2,-2,1204,204);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// photoContainer
	this.photoContainer_mc = new lib.photoContainer_mc();

	this.timeline.addTween(cjs.Tween.get(this.photoContainer_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-262.6,-319.9,1262.7,1780);
p.frameBounds = [rect];


(lib.storage_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(20));

	// storage
	this.text = new cjs.Text("storage", "64px 'Arial'", "#FF0000");
	this.text.lineHeight = 74;
	this.text.lineWidth = 252;
	this.text.setTransform(2,2);

	this.instance = new lib.PreloaderScreen();

	this.instance_1 = new lib.CopyrightScreen();

	this.instance_2 = new lib.WelcomeScreen();

	this.instance_3 = new lib.SelectionScreen();
	this.instance_3.setTransform(-1,0,1,1,0,0,0,-1,0);

	this.instance_4 = new lib.LocationScreen_1();

	this.instance_5 = new lib.LocationScreen_2();

	this.instance_6 = new lib.LocationScreen_3();

	this.instance_7 = new lib.LocationScreen_4();
	this.instance_7.setTransform(-1,0,1,1,0,0,0,-1,0);

	this.instance_8 = new lib.RedirectScreen();

	this.instance_9 = new lib.ResultScreen();

	this.instance_10 = new lib.InstructionScreen();

	this.gravity_explosion_comp = new lib.GravityExplosionMC();
	this.gravity_explosion_comp.setTransform(345,50);

	this.instance_11 = new lib.TrackMove();
	this.instance_11.setTransform(270,50);

	this.instance_12 = new lib.Cursor();
	this.instance_12.setTransform(185,50);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(115.1,50,0.583,0.583,0,0,0,0.1,0);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(45.1,50,0.583,0.583,0,0,0,0.1,0);

	this.instance_13 = new lib.OrientationLockScreen();

	this.instance_14 = new lib.CurtainScreen();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.text}]}).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[{t:this.instance_8}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_10}]},1).to({state:[{t:this.sound_mc},{t:this.fullScreen_mc},{t:this.instance_12},{t:this.instance_11},{t:this.gravity_explosion_comp}]},1).to({state:[{t:this.instance_13}]},1).to({state:[{t:this.instance_14}]},1).to({state:[]},1).wait(5));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,256.5,75.5);
p.frameBounds = [rect, rect=new cjs.Rectangle(-200,0,1200,600), rect, new cjs.Rectangle(-262.6,-190.8,1262.7,1191.9), new cjs.Rectangle(-262.6,-340,1262.7,1321), rect=new cjs.Rectangle(-262.6,-329.4,1262.7,1300.3), rect, rect, rect, new cjs.Rectangle(-200,0,1200,600), new cjs.Rectangle(-262.6,-319.9,1262.7,1780), new cjs.Rectangle(-200,0,1200,600), new cjs.Rectangle(10,0,353,100), new cjs.Rectangle(-200,-10,1200,620), new cjs.Rectangle(-1200,0,3200,600), rect=null, rect, rect, rect, rect];


// stage content:
(lib.storage = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// storage
	this.instance = new lib.storage_1();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(400,300,256.5,75.5);
p.frameBounds = [rect];

})(lib = lib||{}, images = images||{}, createjs = createjs||{}, ss = ss||{});
var lib, images, createjs, ss;