function $(id){
  return document.getElementById(id);
}

function toggleSplit(){

  if($("splitCheck").checked){
    $("splitArea").classList.remove("hidden");
  }else{
    $("splitArea").classList.add("hidden");
  }

}

function getMaterialCost(){

  var cost = Number($("cost").value);

  if($("splitCheck").checked){

    var pages = Number($("pages").value);
    var usePages = Number($("usePages").value);

    return cost * (usePages / pages);

  }else{

    return cost;

  }

}

function getTotalCost(){

  var material = getMaterialCost();
  var shipping = Number($("shipping").value);

  return material + shipping;

}

function updateProfitExtra(){

  var totalCost = getTotalCost();

  var type = $("profitType").value;
  var value = Number($("profitValue").value);

  var text="";

  if(type=="amount"){

    var rate = value / totalCost * 100;

    $("profitUnit").innerText="日元";
    text="("+rate.toFixed(1)+"%)";

  }else{

    var amount = totalCost * value / 100;

    $("profitUnit").innerText="%";
    text="("+Math.round(amount)+"日元)";

  }

  $("profitExtra").innerText=text;

}

function calculate(){

  var material = getMaterialCost();
  var totalCost = getTotalCost();

  var feeRate = Number($("platform").value);

  var profitType = $("profitType").value;
  var profitValue = Number($("profitValue").value);

  var profit;

  if(profitType=="amount"){
    profit = profitValue;
  }else{
    profit = totalCost * profitValue / 100;
  }

  var target = totalCost + profit;

  var price = target / (1 - feeRate);

  price = Math.ceil(price);

  $("result").innerText=
  "材料成本："+material.toFixed(0)+" 日元\n"+
  "总成本："+totalCost.toFixed(0)+" 日元\n"+
  "建议售价："+price+" 日元";

}