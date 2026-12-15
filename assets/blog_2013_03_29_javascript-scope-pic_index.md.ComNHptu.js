import{O as e,R as t,k as n,t as r}from"./chunks/framework.CqrOFMGb.js";var i=JSON.parse(`{"title":"javascript作用域迷宫图谱","description":"","frontmatter":{"layout":"post","title":"javascript作用域迷宫图谱","date":"2013-03-29 13:51:15 +0800","comments":true,"categories":"javascript","statement":true,"keywords":"javascript, scope"},"headers":[],"relativePath":"blog/2013/03/29/javascript-scope-pic/index.md","filePath":"_posts/2013-03-29-javascript-scope-pic.md"}`),a={name:`blog/2013/03/29/javascript-scope-pic/index.md`};function o(r,i,a,o,s,c){return t(),e(`div`,null,[...i[0]||=[n(`<p>分子 原子 质子 中子 电子 原子核 离子</p><p>宇宙 银河系 太阳系 地月系</p><p>例：我的地址是：宇宙银河系太阳系地月系地球中国广东省广州天河区XXX。</p><p>假如外星人来我家作客，必须知道我的地址，才能来我家作客。。。</p><p>我的私有财产你不能动，除非我允许(民主社会)：</p><p>在javascript或其他语言的作用域中同样有类似的，就是说addClass的内部方法或变量你是不能访问的，除非它定义为全局对象（window.xxxx）。。。</p><p><img src="https://user-images.githubusercontent.com/1061012/44856346-c3d39100-ac9f-11e8-8f52-a6be11140c98.jpg" alt="scope"></p><p>例：</p><div class="language-js"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang">js</span><pre class="shiki github-dark" style="background-color:#24292e;color:#e1e4e8;" tabindex="0" dir="ltr"><code><span class="line"><span style="color:#F97583;">var</span><span style="color:#B392F0;">  outer</span><span style="color:#F97583;"> =</span><span style="color:#F97583;"> function</span><span style="color:#E1E4E8;"> (){</span></span>
<span class="line"><span style="color:#79B8FF;">    this</span><span style="color:#E1E4E8;">.v1 </span><span style="color:#F97583;">=</span><span style="color:#79B8FF;">  this</span><span style="color:#E1E4E8;">.v1 </span><span style="color:#F97583;">||</span><span style="color:#79B8FF;"> 2</span><span style="color:#E1E4E8;">;</span></span>
<span class="line"><span style="color:#F97583;">    var</span><span style="color:#E1E4E8;"> fn </span><span style="color:#F97583;">=</span><span style="color:#79B8FF;"> this</span><span style="color:#E1E4E8;">;</span></span>
<span class="line"><span style="color:#F97583;">    var</span><span style="color:#B392F0;"> inner</span><span style="color:#F97583;"> =</span><span style="color:#F97583;"> function</span><span style="color:#E1E4E8;">(){</span></span>
<span class="line"><span style="color:#E1E4E8;">        fn.v1</span><span style="color:#F97583;">++</span><span style="color:#E1E4E8;">;</span></span>
<span class="line"><span style="color:#E1E4E8;">        console.</span><span style="color:#B392F0;">log</span><span style="color:#E1E4E8;">(fn.v1);</span></span>
<span class="line"><span style="color:#E1E4E8;">    }</span></span>
<span class="line"><span style="color:#B392F0;">    inner</span><span style="color:#E1E4E8;">();</span></span>
<span class="line"><span style="color:#E1E4E8;">}</span></span>
<span class="line"><span style="color:#B392F0;">outer</span><span style="color:#E1E4E8;">(); </span><span style="color:#818e99;">// 3</span></span>
<span class="line"><span style="color:#B392F0;">outer</span><span style="color:#E1E4E8;">(); </span><span style="color:#818e99;">// 4</span></span></code></pre></div><div class="language-js"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang">js</span><pre class="shiki github-dark" style="background-color:#24292e;color:#e1e4e8;" tabindex="0" dir="ltr"><code><span class="line"><span style="color:#F97583;">var</span><span style="color:#B392F0;">  outer</span><span style="color:#F97583;"> =</span><span style="color:#F97583;"> function</span><span style="color:#E1E4E8;"> (){</span></span>
<span class="line"><span style="color:#F97583;">    var</span><span style="color:#E1E4E8;"> v1 </span><span style="color:#F97583;">=</span><span style="color:#79B8FF;">  2</span><span style="color:#E1E4E8;">;</span></span>
<span class="line"><span style="color:#F97583;">    return</span><span style="color:#F97583;"> function</span><span style="color:#E1E4E8;">(){</span></span>
<span class="line"><span style="color:#E1E4E8;">        v1</span><span style="color:#F97583;">++</span><span style="color:#E1E4E8;">；</span></span>
<span class="line"><span style="color:#E1E4E8;">        console.</span><span style="color:#B392F0;">log</span><span style="color:#E1E4E8;">(v1);</span></span>
<span class="line"><span style="color:#E1E4E8;">    }</span></span>
<span class="line"><span style="color:#E1E4E8;">}</span></span>
<span class="line"><span style="color:#F97583;">var</span><span style="color:#E1E4E8;"> instance </span><span style="color:#F97583;">=</span><span style="color:#B392F0;"> outer</span><span style="color:#E1E4E8;">();</span></span>
<span class="line"><span style="color:#B392F0;">instance</span><span style="color:#E1E4E8;"> ()</span><span style="color:#818e99;">// 3</span></span>
<span class="line"><span style="color:#B392F0;">instance</span><span style="color:#E1E4E8;"> () </span><span style="color:#818e99;">// 4</span></span></code></pre></div><p>这里的v1 是 outer::Function的私有变量，你只能通过执行outer()来修改它，但你不能通过outer.v1 ,或者outer().v1来访问。</p><p>与此同时，outer()实例化对象会在内存驻扎。</p><p>例：</p><div class="language-js"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang">js</span><pre class="shiki github-dark" style="background-color:#24292e;color:#e1e4e8;" tabindex="0" dir="ltr"><code><span class="line"><span style="color:#F97583;">var</span><span style="color:#E1E4E8;"> mynamespsce </span><span style="color:#F97583;">=</span><span style="color:#E1E4E8;"> {</span></span>
<span class="line"><span style="color:#E1E4E8;">util:{</span></span>
<span class="line"><span style="color:#B392F0;">    docfire</span><span style="color:#E1E4E8;">:</span><span style="color:#F97583;">function</span><span style="color:#E1E4E8;">(){</span></span>
<span class="line"></span>
<span class="line"><span style="color:#E1E4E8;">    },</span></span>
<span class="line"><span style="color:#B392F0;">    extend</span><span style="color:#E1E4E8;">:</span><span style="color:#F97583;">function</span><span style="color:#E1E4E8;">(){</span></span>
<span class="line"></span>
<span class="line"><span style="color:#E1E4E8;">    }</span></span>
<span class="line"><span style="color:#E1E4E8;">    },</span></span>
<span class="line"><span style="color:#E1E4E8;">    ui:{</span></span>
<span class="line"></span>
<span class="line"><span style="color:#E1E4E8;">    },</span></span>
<span class="line"><span style="color:#E1E4E8;">    array:{</span></span>
<span class="line"></span>
<span class="line"><span style="color:#E1E4E8;">    },</span></span>
<span class="line"><span style="color:#818e99;">    //...</span></span>
<span class="line"><span style="color:#E1E4E8;">}</span></span>
<span class="line"><span style="color:#F97583;">var</span><span style="color:#E1E4E8;"> yournamespace </span><span style="color:#F97583;">=</span><span style="color:#E1E4E8;"> {};</span></span></code></pre></div><p>在这里加入你要访问 docfire方法就必须 通过 mynamespace.util.docfire(param),就好像外星人造访你家的例子一样，假如你通过yournamespace.util.docfire(param)访问docfire,由于yournamespace命名空间中没有docfire方法就会提示出错。</p><p>同时，docfire 中存在私有变量或者方法,你是不能访问的。</p>`,16)]])}var s=r(a,[[`render`,o]]);export{i as __pageData,s as default};