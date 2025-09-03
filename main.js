function sillycase(silly) {
  //given a string
  //return string with first half lowercase other uppercase
  //if odd round up
  //brian => briAN
  //if str is odd return round up if even return half lower half upper
  // length % 2 === 0
  
  //slice
  return silly.split('').map(function(c,i){return i<silly.length/2 ? c.toLowerCase():c.toUpperCase()}).join('')
}
  


console.log(sillycase('brian'))//briAN