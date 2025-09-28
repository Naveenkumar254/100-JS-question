// 1.	Write a program to check if a number is even or odd.
let num = 9; 

if (num % 2 === 0) {
  console.log(num + " is Even");
} else {
  console.log(num + " is Odd");
}

// 2.	Find the largest of three numbers.
let a = 75, b = 30, c = 68;

if (a >= b && a >= c) {
  console.log(a + " is the largest");
} else if (b >= a && b >= c) {
  console.log(b + " is the largest");
} else {
  console.log(c + " is the largest");
}

// 3.	Swap two numbers without using a third variable.

//4.	Reverse a string without using built-in functions.
 let str = "hello";
 let reversed = "";

 for (let i = str.length - 1; i >=0; i--) {
    reversed += str[i];
 }

 console.log("original styring:" + str);
 console.log("reversed string:" + reversed );

 //5.	Count vowels and consonants in a string.

 //6.	Check if a string is a palindrome.
 let str1 = "NAVEEN";
let isPalindrome = true;

let lowerStr = str.toLowerCase();

for (let i = 0; i < lowerStr.length / 2; i++) {
  if (lowerStr[i] !== lowerStr[lowerStr.length - 1 - i]) {
    isPalindrome = false;
    break;
  }
}

if (isPalindrome) {
  console.log(str1 + " is a Palindrome");
} else {
  console.log(str1 + " is NOT a Palindrome");
}

//7.	Find the factorial of a number using recursion.
function factorial(n) {
  if (n === 0 || n === 1) {
    return 1;
  } else {
    return n * factorial(n - 1);
  }
}

let num1 = 5;
console.log("Factorial of " + num1 + " is " + factorial(num1));

//8.	Print Fibonacci series up to n terms.

//9.	Check if a number is prime.
let num2 = 17;
let isPrime = true;

if (num2 <= 1) {
  isPrime = false;
} else {
  for (let i = 2; i <= Math.sqrt(num2); i++) {
    if (num2 % i === 0) {
      isPrime = false;
      break;
    }
  }
}

if (isPrime) {
  console.log(num2 + " is a Prime number");
} else {
  console.log(num2 + " is NOT a Prime number");
}

// 10.	Find the sum of digits of a number.
let num3 = 12345;
let sum = 0;
let temp = num3;

while (temp > 0) {
  sum += temp % 10; 
  temp = Math.floor(temp / 10); 
}

console.log("Sum of digits of " + num3 + " is " + sum);

//11.	Reverse a number (e.g., 123 → 321).
let num4 = 123;
let reversed1 = 0;
let temp1 = num;

while (temp > 0) {
  let digit = temp % 10;        
  reversed1 = reversed1 * 10 + digit; 
  temp1 = Math.floor(temp1 / 10); 
}

console.log("Original Number: " + num4);
console.log("Reversed Number: " + reversed1);

//12.	Find the greatest common divisor (GCD) of two numbers.
function gcd(a, b) {
  while (b !== 0) {
    let temp = b;
    b = a % b;
    a = temp;
  }
  return a;
}

let num5 = 36, num6 = 60;
console.log("GCD of " + num5 + " and " + num6 + " is " + gcd(num1, num2));

//13.	Find the least common multiple (LCM) of two numbers.
function gcd(a, b) {
  while (b !== 0) {
    let temp = b;
    b = a % b;
    a = temp;
  }
  return a;
}

function lcm(a, b) {
  return (a * b) / gcd(a, b);
}

let num7 = 12, num8 = 18;
console.log("LCM of " + num7 + " and " + num8 + " is " + lcm(num7, num8));

//14.	Check if a year is a leap year.
let year = 2025;

if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
  console.log(year + " is a Leap Year");
} else {
  console.log(year + " is NOT a Leap Year");
}

//15.	Convert Celsius to Fahrenheit and vice versa.

//16.	Count words in a sentence.
let sentence = "Hello I Am Web Developer";
let words = 0;
let inWord = false;

for (let i = 0; i < sentence.length; i++) {
  if (sentence[i] !== ' ' && !inWord) {
    words++;
    inWord = true;
  } else if (sentence[i] === ' ') {
    inWord = false;
  }
}

console.log("Total words in sentence: " + words);

// 17. Find ASCII value of a character
let ch = 'A';
console.log("ASCII of", ch, "=", ch.charCodeAt(0));




// 18. Check if two strings are anagrams
function areAnagrams(s1, s2) {
  let a = s1.replace(/\s+/g, '').toLowerCase();
  let b = s2.replace(/\s+/g, '').toLowerCase();
  if (a.length !== b.length) return false;
  let count = {};
  for (let c of a) count[c] = (count[c] || 0) + 1;
  for (let c of b) {
    if (!count[c]) return false;
    count[c]--;
  }
  return true;
}
console.log(areAnagrams("listen", "silent")); // true




// 19. Print multiplication table of a number
let n = 7;
for (let i = 1; i <= 10; i++) {
  console.log(`${n} x ${i} = ${n * i}`);
}

// 20. Find minimum and maximum in an array
let arr = [5, 2, 9, 1, 7];
let min = arr[0], max = arr[0];
for (let v of arr) {
  if (v < min) min = v;
  if (v > max) max = v;
}
console.log("min =", min, "max =", max);

// 21. Find the second largest number in an array
let arr2 = [10, 5, 20, 20, 8];
let first = -Infinity, second = -Infinity;
for (let v of arr2) {
  if (v > first) {
    second = first;
    first = v;
  } else if (v > second && v < first) {
    second = v;
  }
}
console.log("Second largest =", (second === -Infinity ? null : second));

// 22. Remove duplicates from an array
let arr3 = [1,2,2,3,4,3];
let unique = [...new Set(arr3)];
console.log(unique); // [1,2,3,4]




// 23. Sort an array without using sort() (bubble sort)
let arr4 = [5,2,9,1,5];
for (let i = 0; i < arr4.length - 1; i++) {
  for (let j = 0; j < arr4.length - 1 - i; j++) {
    if (arr4[j] > arr4[j+1]) {
      let t = arr4[j];
      arr4[j] = arr4[j+1];
      arr4[j+1] = t;
    }
  }
}
console.log(arr4);

// 24. Find the sum of all elements in an array
let arr5 = [1,2,3,4,5];
let sum1 = 0;
for (let v of arr5) sum += v;
console.log("Sum =", sum);

// 25. Count occurrences of an element in an array
function countOccurrences(arr, x) {
  let cnt = 0;
  for (let v of arr) if (v === x) cnt++;
  return cnt;
}
console.log(countOccurrences([1,2,2,3,2], 2)); // 3

// 26. Find missing number in a sequence (1–n)
function findMissing(arr, n) {
  let expected = (n * (n + 1)) / 2;
  let actual = 0;
  for (let v of arr) actual += v;
  return expected - actual;
}

console.log(findMissing([1,2,4,5], 5)); // 3

// 27. Check if a number is an Armstrong number
function isArmstrong(num) {
  let s = String(num);
  let power = s.length;
  let sum = 0;
  for (let ch of s) sum += Math.pow(+ch, power);
  return sum === num;
}
console.log(isArmstrong(153)); 

// 28. Generate a random number between 1–100
let rand = Math.floor(Math.random() * 100) + 1;
console.log(rand);

// 29. Find square root of a number without using Math.sqrt() (Newton's method)
function sqrt(n, eps = 1e-10) {
  if (n < 0) return NaN;
  if (n === 0) return 0;
  let x = n;
  while (true) {
    let root = 0.5 * (x + n / x);
    if (Math.abs(root - x) < eps) return root;
    x = root;
  }
}
console.log(sqrt(25)); 

// 30. Reverse words in a sentence
let sentence1 = "hello world from javascript";
let parts = sentence.split(' ');
let revWords = "";
for (let i = parts.length - 1; i >= 0; i--) {
  revWords += parts[i] + (i === 0 ? "" : " ");
}
console.log(revWords); 

// 31. Binary Search
function binarySearch(arr, x) {
  let l = 0, r = arr.length - 1;
  while (l <= r) {
    let mid = Math.floor((l + r) / 2);
    if (arr[mid] === x) return mid;
    else if (arr[mid] < x) l = mid + 1;
    else r = mid - 1;
  }
  return -1;
}
console.log(binarySearch([1,3,5,7,9], 7));

// 32. Linear Search
function linearSearch(arr, x) {
  for (let i = 0; i < arr.length; i++) if (arr[i] === x) return i;
  return -1;
}

// 33. Longest word in a sentence
let sentence2 = "JavaScript is amazing";
let longest = sentence2.split(" ").reduce((a,b)=>a.length>b.length?a:b);
console.log(longest);

// 34. Capitalize first letter of each word
let str2 = "hello world from js";
let result = str2.split(" ").map(w => w[0].toUpperCase() + w.slice(1)).join(" ");
console.log(result);

// 35. Flatten a nested array
function flatten(arr) {
  return arr.reduce((acc,v)=> acc.concat(Array.isArray(v)?flatten(v):v), []);
}
console.log(flatten([1,[2,[3,4]],5]));

// 36. Intersection of two arrays
let a1 = [1,2,3], a2 = [2,3,4];
let inter = a1.filter(v => a2.includes(v));
console.log(inter);

// 37. Union of two arrays
let union = [...new Set([...a1, ...a2])];
console.log(union);

// 38. Remove falsy values
let arr9 = [0,1,false,2,"",3,null,undefined];
console.log(arr9.filter(Boolean));

// 39. All primes up to n
function primes(n) {
  let res = [];
  for (let i=2;i<=n;i++) {
    let prime = true;
    for (let j=2;j*j<=i;j++) if (i%j===0) prime=false;
    if (prime) res.push(i);
  }
  return res;
}
console.log(primes(20));

// 40. Number → Binary
let num9 = 10;
console.log(num9.toString(2));

// 41. Binary → Decimal
let bin = "1010";
console.log(parseInt(bin,2));

// 42. Frequency of characters
let s = "javascript";
let freq = {};
for (let c of s) freq[c] = (freq[c]||0)+1;
console.log(freq);

// 43. Longest substring without repeating chars
function longestUnique(s){
  let set=new Set(),l=0,max=0;
  for(let r=0;r<s.length;r++){
    while(set.has(s[r])) set.delete(s[l++]);
    set.add(s[r]);
    max=Math.max(max,r-l+1);
  }
  return max;
}
console.log(longestUnique("abcabcbb"));

// 44. Stack using arrays
class Stack {
  constructor(){this.items=[];}
  push(x){this.items.push(x);}
  pop(){return this.items.pop();}
  peek(){return this.items[this.items.length-1];}
}

// 45. Queue using arrays
class Queue {
  constructor(){this.items=[];}
  enqueue(x){this.items.push(x);}
  dequeue(){return this.items.shift();}
}

// 46. Factorial using loop
function fact(n){let res=1;for(let i=2;i<=n;i++)res*=i;return res;}

// 47. Debounce function
function debounce(fn,delay){
  let t;
  return (...args)=>{
    clearTimeout(t);
    t=setTimeout(()=>fn(...args),delay);
  }
}

// 48. Throttle function
function throttle(fn,limit){
  let flag=true;
  return (...args)=>{
    if(flag){
      fn(...args);
      flag=false;
      setTimeout(()=>flag=true,limit);
    }
  }
}

// 49. Sum of first n natural numbers
function sumN(n){return n*(n+1)/2;}

// 50. Rotate array by k
function rotate(arr,k){
  k%=arr.length;
  return arr.slice(-k).concat(arr.slice(0,-k));
}

// 51. Median of array
function median(arr){
  arr.sort((a,b)=>a-b);
  let mid=Math.floor(arr.length/2);
  return arr.length%2?arr[mid]:(arr[mid-1]+arr[mid])/2;
}

// 52. Mode of array
function mode(arr){
  let freq={},max=0,res;
  for(let v of arr) freq[v]=(freq[v]||0)+1;
  for(let k in freq) if(freq[k]>max){max=freq[k];res=k;}
  return res;
}

// 53. Bubble sort
function bubble(arr){
  for(let i=0;i<arr.length-1;i++)
    for(let j=0;j<arr.length-1-i;j++)
      if(arr[j]>arr[j+1])[arr[j],arr[j+1]]=[arr[j+1],arr[j]];
  return arr;
}

// 54. Insertion sort
function insertion(arr){
  for(let i=1;i<arr.length;i++){
    let key=arr[i],j=i-1;
    while(j>=0&&arr[j]>key){arr[j+1]=arr[j];j--;}
    arr[j+1]=key;
  }
  return arr;
}

// 55. Selection sort
function selection(arr){
  for(let i=0;i<arr.length;i++){
    let min=i;
    for(let j=i+1;j<arr.length;j++) if(arr[j]<arr[min])min=j;
    [arr[i],arr[min]]=[arr[min],arr[i]];
  }
  return arr;
}

// 56. Merge sort
function mergeSort(arr){
  if(arr.length<=1)return arr;
  let mid=Math.floor(arr.length/2);
  let left=mergeSort(arr.slice(0,mid));
  let right=mergeSort(arr.slice(mid));
  return merge(left,right);
}
function merge(l,r){
  let res=[];
  while(l.length&&r.length){
    res.push(l[0]<r[0]?l.shift():r.shift());
  }
  return res.concat(l,r);
}

// 57. Quick sort
function quick(arr){
  if(arr.length<=1)return arr;
  let pivot=arr[arr.length-1],left=[],right=[];
  for(let i=0;i<arr.length-1;i++){
    if(arr[i]<pivot) left.push(arr[i]); else right.push(arr[i]);
  }
  return [...quick(left),pivot,...quick(right)];
}

// 58. Reverse linked list (simulate array)
let arrLL=[1,2,3,4];
arrLL.reverse();
console.log(arrLL);

// 59. Find duplicate elements
let arrDup=[1,2,3,2,4,3];
let dup=arrDup.filter((v,i)=>arrDup.indexOf(v)!==i);
console.log([...new Set(dup)]);

// 60. First non-repeated character
function firstNonRepeat(s){
  let freq={};
  for(let c of s)freq[c]=(freq[c]||0)+1;
  for(let c of s)if(freq[c]===1)return c;
  return null;
}

// 61. Balanced brackets
function isBalanced(s){
  let stack=[],map={')':'(','}':'{',']':'['};
  for(let c of s){
    if("({[".includes(c)) stack.push(c);
    else if(")}]".includes(c)){
      if(stack.pop()!==map[c]) return false;
    }
  }
  return stack.length===0;
}

// 62. Power (x^y) without Math.pow
function power(x,y){
  let res=1;
  for(let i=0;i<y;i++) res*=x;
  return res;
}

// 63. Shuffle array
function shuffle(arr){
  for(let i=arr.length-1;i>0;i--){
    let j=Math.floor(Math.random()*(i+1));
    [arr[i],arr[j]]=[arr[j],arr[i]];
  }
  return arr;
}

// 64. Memoization for factorial
let memo={};
function fact(n){
  if(n<=1) return 1;
  if(memo[n]) return memo[n];
  return memo[n]=n*fact(n-1);
}

// 65. Count pairs with given sum
function countPairs(arr,sum){
  let cnt=0;
  for(let i=0;i<arr.length;i++)
    for(let j=i+1;j<arr.length;j++)
      if(arr[i]+arr[j]===sum) cnt++;
  return cnt;
}

// 66. Binary → Hex
let binStr="1010";
console.log(parseInt(binStr,2).toString(16));

// 67. String compression
function compress(s){
  let res="",count=1;
  for(let i=0;i<s.length;i++){
    if(s[i]===s[i+1]) count++;
    else {res+=s[i]+(count>1?count:""); count=1;}
  }
  return res;
}
console.log(compress("aaabbc")); 

// 68. Check perfect square
function isPerfectSquare(n){
  let x=Math.floor(Math.sqrt(n));
  return x*x===n;
}

// 69. Number palindrome
function isNumPalin(n){
  let rev=0,temp=n;
  while(temp){rev=rev*10+temp%10;temp=Math.floor(temp/10);}
  return rev===n;
}

// 70. Longest common prefix
function lcp(arr){
  if(!arr.length)return "";
  let prefix=arr[0];
  for(let s of arr){
    while(s.indexOf(prefix)!==0){
      prefix=prefix.slice(0,-1);
      if(!prefix)return "";
    }
  }
  return prefix;
}

// 71. Deep Clone function
function deepClone(obj) {
  if (obj === null || typeof obj !== "object") return obj;
  if (Array.isArray(obj)) return obj.map(deepClone);
  let copy = {};
  for (let k in obj) copy[k] = deepClone(obj[k]);
  return copy;
}

// 72. Currying
function curry(fn) {
  return function curried(...args) {
    return args.length >= fn.length
      ? fn(...args)
      : (...next) => curried(...args, ...next);
  };
}
const sum6 = (a,b,c)=>a+b+c;
let curriedSum = curry(sum6);
console.log(curriedSum(1)(2)(3)); // 6

// 73. Custom bind()
Function.prototype.myBind = function(context,...args){
  let fn=this;
  return function(...next){
    return fn.apply(context,[...args,...next]);
  }
}

// 74. Custom call()
Function.prototype.myCall = function(context,...args){
  context=context||globalThis;
  let sym=Symbol();
  context[sym]=this;
  let res=context[sym](...args);
  delete context[sym];
  return res;
}

// 75. Custom apply()
Function.prototype.myApply = function(context,args){
  context=context||globalThis;
  let sym=Symbol();
  context[sym]=this;
  let res=context[sym](...(args||[]));
  delete context[sym];
  return res;
}

// 76. Event Emitter
class EventEmitter {
  constructor(){this.events={};}
  on(e,fn){(this.events[e]=this.events[e]||[]).push(fn);}
  emit(e,...args){(this.events[e]||[]).forEach(fn=>fn(...args));}
  off(e,fn){this.events[e]=this.events[e].filter(f=>f!==fn);}
}

// 77. Manual Promise
class MyPromise {
  constructor(executor){
    this.cb=[];
    executor((v)=>this.resolve(v));
  }
  resolve(v){this.cb.forEach(fn=>fn(v));}
  then(fn){this.cb.push(fn);}
}

// 78. Async/Await using Promises
function asyncFn(){
  return new Promise(res=>setTimeout(()=>res("done"),1000));
}
async function run(){
  let r=await asyncFn();
  console.log(r);
}
run();

// 79. Retry logic
async function retry(fn,times){
  for(let i=0;i<times;i++){
    try{ return await fn(); }
    catch(e){ if(i===times-1) throw e; }
  }
}

// 80. Function result caching (memoization)
function memoize(fn){
  let cache={};
  return function(...args){
    let key=JSON.stringify(args);
    if(cache[key]) return cache[key];
    return cache[key]=fn(...args);
  }
}

// 81. Rate limiter
function rateLimiter(fn,limit){
  let last=0;
  return function(...args){
    let now=Date.now();
    if(now-last>=limit){
      last=now;
      return fn(...args);
    }
  }
}

// 82. Merge intervals
function merge(intervals){
  intervals.sort((a,b)=>a[0]-b[0]);
  let res=[intervals[0]];
  for(let i=1;i<intervals.length;i++){
    let last=res[res.length-1];
    if(intervals[i][0]<=last[1])
      last[1]=Math.max(last[1],intervals[i][1]);
    else res.push(intervals[i]);
  }
  return res;
}

// 83. kth largest element
function kthLargest(arr,k){
  arr.sort((a,b)=>b-a);
  return arr[k-1];
}

// 84. Majority element
function majority(arr){
  let count=0,candidate=null;
  for(let n of arr){
    if(count===0) candidate=n;
    count+=(n===candidate?1:-1);
  }
  return candidate;
}

// 85. Kadane’s Algorithm (max subarray sum)
function maxSubArray(arr){
  let max=arr[0],cur=arr[0];
  for(let i=1;i<arr.length;i++){
    cur=Math.max(arr[i],cur+arr[i]);
    max=Math.max(max,cur);
  }
  return max;
}

// 86. Coin Change (min coins)
function coinChange(coins,amount){
  let dp=Array(amount+1).fill(Infinity);
  dp[0]=0;
  for(let c of coins){
    for(let i=c;i<=amount;i++){
      dp[i]=Math.min(dp[i],dp[i-c]+1);
    }
  }
  return dp[amount]===Infinity?-1:dp[amount];
}

// 87. Longest Increasing Subsequence
function LIS(arr){
  let dp=Array(arr.length).fill(1),max=1;
  for(let i=1;i<arr.length;i++){
    for(let j=0;j<i;j++)
      if(arr[i]>arr[j]) dp[i]=Math.max(dp[i],dp[j]+1);
    max=Math.max(max,dp[i]);
  }
  return max;
}

// 88. Shortest path in grid (BFS)
function shortestPath(grid){
  let n=grid.length,m=grid[0].length;
  let q=[[0,0,0]],vis=new Set(["0,0"]);
  let dirs=[[1,0],[-1,0],[0,1],[0,-1]];
  while(q.length){
    let [x,y,d]=q.shift();
    if(x===n-1&&y===m-1) return d;
    for(let [dx,dy] of dirs){
      let nx=x+dx,ny=y+dy;
      if(nx>=0&&ny>=0&&nx<n&&ny<m&&grid[nx][ny]===0&&!vis.has(nx+","+ny)){
        vis.add(nx+","+ny);
        q.push([nx,ny,d+1]);
      }
    }
  }
  return -1;
}

// 89. Tower of Hanoi
function hanoi(n,from,to,aux){
  if(n===1){console.log(`Move 1 from ${from} to ${to}`);return;}
  hanoi(n-1,from,aux,to);
  console.log(`Move ${n} from ${from} to ${to}`);
  hanoi(n-1,aux,to,from);
}

// 90. N-Queens
function solveNQueens(n){
  let res=[],board=Array(n).fill().map(()=>Array(n).fill("."));
  function backtrack(r,cols,diag1,diag2){
    if(r===n){res.push(board.map(row=>row.join("")));return;}
    for(let c=0;c<n;c++){
      if(cols.has(c)||diag1.has(r-c)||diag2.has(r+c)) continue;
      board[r][c]="Q";cols.add(c);diag1.add(r-c);diag2.add(r+c);
      backtrack(r+1,cols,diag1,diag2);
      board[r][c]=".";cols.delete(c);diag1.delete(r-c);diag2.delete(r+c);
    }
  }
  backtrack(0,new Set(),new Set(),new Set());
  return res;
}

// 91. Binary Tree
class Node{
  constructor(val){this.val=val;this.left=this.right=null;}
}
class BinaryTree{
  constructor(){this.root=null;}
  insert(val){
    if(!this.root){this.root=new Node(val);return;}
    let q=[this.root];
    while(q.length){
      let n=q.shift();
      if(!n.left){n.left=new Node(val);break;}
      else q.push(n.left);
      if(!n.right){n.right=new Node(val);break;}
      else q.push(n.right);
    }
  }
}

// 92. Depth-First Search (DFS)
function dfs(node){
  if(!node) return;
  console.log(node.val);
  dfs(node.left);
  dfs(node.right);
}

// 93. Breadth-First Search (BFS)
function bfs(root){
  let q=[root];
  while(q.length){
    let n=q.shift();
    console.log(n.val);
    if(n.left) q.push(n.left);
    if(n.right) q.push(n.right);
  }
}

// 94. Serialize & Deserialize Binary Tree
function serialize(root){
  if(!root) return "null";
  return root.val+","+serialize(root.left)+","+serialize(root.right);
}
function deserialize(data){
  let arr=data.split(",");
  function build(){
    let v=arr.shift();
    if(v==="null") return null;
    let node=new Node(+v);
    node.left=build();node.right=build();
    return node;
  }
  return build();
}

// 95. Detect cycle in linked list
function hasCycle(head){
  let slow=head,fast=head;
  while(fast&&fast.next){
    slow=slow.next;
    fast=fast.next.next;
    if(slow===fast) return true;
  }
  return false;
}

// 96. Detect cycle in graph
function hasCycleGraph(adj){
  let vis=new Set(),stack=new Set();
  function dfs(v){
    if(stack.has(v)) return true;
    if(vis.has(v)) return false;
    vis.add(v);stack.add(v);
    for(let nei of adj[v]||[]) if(dfs(nei)) return true;
    stack.delete(v);
    return false;
  }
  for(let v in adj) if(dfs(v)) return true;
  return false;
}

// 97. Dijkstra’s Algorithm
function dijkstra(graph,start){
  let dist={},pq=[[0,start]];
  for(let v in graph) dist[v]=Infinity;
  dist[start]=0;
  while(pq.length){
    pq.sort((a,b)=>a[0]-b[0]);
    let [d,u]=pq.shift();
    if(d>dist[u]) continue;
    for(let [v,w] of graph[u]){
      if(dist[u]+w<dist[v]){
        dist[v]=dist[u]+w;
        pq.push([dist[v],v]);
      }
    }
  }
  return dist;
}

// 98. A* Algorithm (pathfinding)
function AStar(start,goal,neighbors,h){
  let open=[start],g=new Map([[start,0]]),f=new Map([[start,h(start)]]);
  let came=new Map();
  while(open.length){
    open.sort((a,b)=>f.get(a)-f.get(b));
    let cur=open.shift();
    if(cur===goal){
      let path=[cur];while(came.has(cur)){cur=came.get(cur);path.unshift(cur);}return path;
    }
    for(let [nei,cost] of neighbors(cur)){
      let t=g.get(cur)+cost;
      if(t<(g.get(nei)||Infinity)){
        came.set(nei,cur);
        g.set(nei,t);
        f.set(nei,t+h(nei));
        if(!open.includes(nei)) open.push(nei);
      }
    }
  }
  return [];
}

// 99. LRU Cache
class LRUCache{
  constructor(cap){this.cap=cap;this.map=new Map();}
  get(k){
    if(!this.map.has(k)) return -1;
    let v=this.map.get(k);
    this.map.delete(k);this.map.set(k,v);
    return v;
  }
  put(k,v){
    if(this.map.has(k)) this.map.delete(k);
    else if(this.map.size===this.cap) this.map.delete(this.map.keys().next().value);
    this.map.set(k,v);
  }
}

// 100. Simple Blockchain
const crypto=require("crypto");
class Block{
  constructor(index,prevHash,data){
    this.index=index;
    this.prevHash=prevHash;
    this.data=data;
    this.hash=this.calcHash();
  }
  calcHash(){
    return crypto.createHash("sha256").update(this.index+this.prevHash+JSON.stringify(this.data)).digest("hex");
  }
}
class Blockchain{
  constructor(){this.chain=[new Block(0,"0","Genesis")];}
  addBlock(data){
    let prev=this.chain[this.chain.length-1];
    this.chain.push(new Block(this.chain.length,prev.hash,data));
  }
}




