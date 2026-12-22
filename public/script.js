//counts how many times the Generate button was clicked since the page loaded
var generateClicks = 0;

function countGenerateClick(){
    generateClicks++;
    var times = generateClicks === 1 ? "time" : "times";
    $("#clickCount").text("You clicked " + generateClicks + " " + times + " on this button.");
}

$("#generate").click(function(){
    countGenerateClick();
    var lorem=$("#lorem");
    lorem.html("");  //will clean the div
    var quantity=$("#quantity")[0].valueAsNumber;  //
    var data= ["Lorem ipsum", "quia dolor sit", "amet", "consectetur", "mia", "Non", "eram nescius", "Brute", "cum", "quae summis ingeniis", "exquisitaque doctrina philosophi", "Graeco sermone tractavissent"];
    
    //looping to generate data; start over at the first phrase when the list runs out
    for (var i=0; i<quantity; i++){
        lorem.append("<p>"+ data[i % data.length]+"</p>");
    }
});

$("#copy").click(function(){
    var range=document.createRange();
    range.selectNode($("#lorem")[0]);
    window.getSelection().removeAllRanges();  //clear added ranges
    window.getSelection().addRange(range);
    document.execCommand("copy");
    //window.getSelection().removeAllRanges();
});

