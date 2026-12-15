import{O as e,R as t,k as n,t as r}from"./chunks/framework.CqrOFMGb.js";var i=JSON.parse(`{"title":"javascript类库中和编程语言中getter和setter","description":"","frontmatter":{"layout":"post","title":"javascript类库中和编程语言中getter和setter","date":"2013-08-17 23:16:31 +0800","comments":true,"statement":true,"category":"javascript","tags":["getter","setter","javascript","java"]},"headers":[],"relativePath":"blog/2013/08/17/javascript-lib-and-other-programming-language-s-getter-and-setter/index.md","filePath":"_posts/2013-08-17-javascript-lib-and-other-programming-language-s-getter-and-setter.md"}`),a={name:`blog/2013/08/17/javascript-lib-and-other-programming-language-s-getter-and-setter/index.md`};function o(r,i,a,o,s,c){return t(),e(`div`,null,[...i[0]||=[n(`<p>1.backbonejs中的getter和setter</p><p>所说的backbonejs中的getter和setter就是内部自定义get和set方法，set方法嵌入了<code>Pub/Sub模型</code>,<br> 例如 <code>book.on(&quot;change:title change:author&quot;, ...);</code>当<code>book.set(&#39;title&#39;:&#39;othertitle&#39;);</code>触发<code>change</code>对用的<code>function</code>,<br> 解开二重锁 （不等于自身和并且非正在执行change function)。</p><div class="language-javascript"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang">javascript</span><pre class="shiki github-dark" style="background-color:#24292e;color:#e1e4e8;" tabindex="0" dir="ltr"><code><span class="line"><span style="color:#B392F0;">    set</span><span style="color:#E1E4E8;">: </span><span style="color:#F97583;">function</span><span style="color:#E1E4E8;">(</span><span style="color:#FFAB70;">key</span><span style="color:#E1E4E8;">, </span><span style="color:#FFAB70;">val</span><span style="color:#E1E4E8;">, </span><span style="color:#FFAB70;">options</span><span style="color:#E1E4E8;">) {</span></span>
<span class="line"><span style="color:#F97583;">      var</span><span style="color:#E1E4E8;"> attr, attrs, unset, changes, silent, changing, prev, current;</span></span>
<span class="line"><span style="color:#F97583;">      if</span><span style="color:#E1E4E8;"> (key </span><span style="color:#F97583;">==</span><span style="color:#79B8FF;"> null</span><span style="color:#E1E4E8;">) </span><span style="color:#F97583;">return</span><span style="color:#79B8FF;"> this</span><span style="color:#E1E4E8;">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#818e99;">      // Handle both \`&quot;key&quot;, value\` and \`{key: value}\` -style arguments.</span></span>
<span class="line"><span style="color:#F97583;">      if</span><span style="color:#E1E4E8;"> (</span><span style="color:#F97583;">typeof</span><span style="color:#E1E4E8;"> key </span><span style="color:#F97583;">===</span><span style="color:#9ECBFF;"> &#39;object&#39;</span><span style="color:#E1E4E8;">) {</span></span>
<span class="line"><span style="color:#E1E4E8;">        attrs </span><span style="color:#F97583;">=</span><span style="color:#E1E4E8;"> key;</span></span>
<span class="line"><span style="color:#E1E4E8;">        options </span><span style="color:#F97583;">=</span><span style="color:#E1E4E8;"> val;</span></span>
<span class="line"><span style="color:#E1E4E8;">      } </span><span style="color:#F97583;">else</span><span style="color:#E1E4E8;"> {</span></span>
<span class="line"><span style="color:#E1E4E8;">        (attrs </span><span style="color:#F97583;">=</span><span style="color:#E1E4E8;"> {})[key] </span><span style="color:#F97583;">=</span><span style="color:#E1E4E8;"> val;</span></span>
<span class="line"><span style="color:#E1E4E8;">      }</span></span>
<span class="line"></span>
<span class="line"><span style="color:#E1E4E8;">      options </span><span style="color:#F97583;">||</span><span style="color:#E1E4E8;"> (options </span><span style="color:#F97583;">=</span><span style="color:#E1E4E8;"> {});</span></span>
<span class="line"></span>
<span class="line"><span style="color:#818e99;">      // Run validation.</span></span>
<span class="line"><span style="color:#F97583;">      if</span><span style="color:#E1E4E8;"> (</span><span style="color:#F97583;">!</span><span style="color:#79B8FF;">this</span><span style="color:#E1E4E8;">.</span><span style="color:#B392F0;">_validate</span><span style="color:#E1E4E8;">(attrs, options)) </span><span style="color:#F97583;">return</span><span style="color:#79B8FF;"> false</span><span style="color:#E1E4E8;">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#818e99;">      // Extract attributes and options.</span></span>
<span class="line"><span style="color:#E1E4E8;">      unset           </span><span style="color:#F97583;">=</span><span style="color:#E1E4E8;"> options.unset;</span></span>
<span class="line"><span style="color:#E1E4E8;">      silent          </span><span style="color:#F97583;">=</span><span style="color:#E1E4E8;"> options.silent;</span></span>
<span class="line"><span style="color:#E1E4E8;">      changes         </span><span style="color:#F97583;">=</span><span style="color:#E1E4E8;"> [];</span></span>
<span class="line"><span style="color:#E1E4E8;">      changing        </span><span style="color:#F97583;">=</span><span style="color:#79B8FF;"> this</span><span style="color:#E1E4E8;">._changing;</span></span>
<span class="line"><span style="color:#79B8FF;">      this</span><span style="color:#E1E4E8;">._changing  </span><span style="color:#F97583;">=</span><span style="color:#79B8FF;"> true</span><span style="color:#E1E4E8;">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#F97583;">      if</span><span style="color:#E1E4E8;"> (</span><span style="color:#F97583;">!</span><span style="color:#E1E4E8;">changing) {</span></span>
<span class="line"><span style="color:#79B8FF;">        this</span><span style="color:#E1E4E8;">._previousAttributes </span><span style="color:#F97583;">=</span><span style="color:#E1E4E8;"> _.</span><span style="color:#B392F0;">clone</span><span style="color:#E1E4E8;">(</span><span style="color:#79B8FF;">this</span><span style="color:#E1E4E8;">.attributes);</span></span>
<span class="line"><span style="color:#79B8FF;">        this</span><span style="color:#E1E4E8;">.changed </span><span style="color:#F97583;">=</span><span style="color:#E1E4E8;"> {};</span></span>
<span class="line"><span style="color:#E1E4E8;">      }</span></span>
<span class="line"><span style="color:#E1E4E8;">      current </span><span style="color:#F97583;">=</span><span style="color:#79B8FF;"> this</span><span style="color:#E1E4E8;">.attributes, prev </span><span style="color:#F97583;">=</span><span style="color:#79B8FF;"> this</span><span style="color:#E1E4E8;">._previousAttributes;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#818e99;">      // Check for changes of \`id\`.</span></span>
<span class="line"><span style="color:#F97583;">      if</span><span style="color:#E1E4E8;"> (</span><span style="color:#79B8FF;">this</span><span style="color:#E1E4E8;">.idAttribute </span><span style="color:#F97583;">in</span><span style="color:#E1E4E8;"> attrs) </span><span style="color:#79B8FF;">this</span><span style="color:#E1E4E8;">.id </span><span style="color:#F97583;">=</span><span style="color:#E1E4E8;"> attrs[</span><span style="color:#79B8FF;">this</span><span style="color:#E1E4E8;">.idAttribute];</span></span>
<span class="line"></span>
<span class="line"><span style="color:#818e99;">      // For each \`set\` attribute, update or delete the current value.</span></span>
<span class="line"><span style="color:#F97583;">      for</span><span style="color:#E1E4E8;"> (attr </span><span style="color:#F97583;">in</span><span style="color:#E1E4E8;"> attrs) {</span></span>
<span class="line"><span style="color:#E1E4E8;">        val </span><span style="color:#F97583;">=</span><span style="color:#E1E4E8;"> attrs[attr];</span></span>
<span class="line"><span style="color:#F97583;">        if</span><span style="color:#E1E4E8;"> (</span><span style="color:#F97583;">!</span><span style="color:#E1E4E8;">_.</span><span style="color:#B392F0;">isEqual</span><span style="color:#E1E4E8;">(current[attr], val)) changes.</span><span style="color:#B392F0;">push</span><span style="color:#E1E4E8;">(attr);</span></span>
<span class="line"><span style="color:#F97583;">        if</span><span style="color:#E1E4E8;"> (</span><span style="color:#F97583;">!</span><span style="color:#E1E4E8;">_.</span><span style="color:#B392F0;">isEqual</span><span style="color:#E1E4E8;">(prev[attr], val)) {</span></span>
<span class="line"><span style="color:#79B8FF;">          this</span><span style="color:#E1E4E8;">.changed[attr] </span><span style="color:#F97583;">=</span><span style="color:#E1E4E8;"> val;</span></span>
<span class="line"><span style="color:#E1E4E8;">        } </span><span style="color:#F97583;">else</span><span style="color:#E1E4E8;"> {</span></span>
<span class="line"><span style="color:#F97583;">          delete</span><span style="color:#79B8FF;"> this</span><span style="color:#E1E4E8;">.changed[attr];</span></span>
<span class="line"><span style="color:#E1E4E8;">        }</span></span>
<span class="line"><span style="color:#E1E4E8;">        unset </span><span style="color:#F97583;">?</span><span style="color:#F97583;"> delete</span><span style="color:#E1E4E8;"> current[attr] </span><span style="color:#F97583;">:</span><span style="color:#E1E4E8;"> current[attr] </span><span style="color:#F97583;">=</span><span style="color:#E1E4E8;"> val;</span></span>
<span class="line"><span style="color:#E1E4E8;">      }</span></span>
<span class="line"></span>
<span class="line"><span style="color:#818e99;">      // Trigger all relevant attribute changes.</span></span>
<span class="line"><span style="color:#F97583;">      if</span><span style="color:#E1E4E8;"> (</span><span style="color:#F97583;">!</span><span style="color:#E1E4E8;">silent) {</span></span>
<span class="line"><span style="color:#F97583;">        if</span><span style="color:#E1E4E8;"> (changes.</span><span style="color:#79B8FF;">length</span><span style="color:#E1E4E8;">) </span><span style="color:#79B8FF;">this</span><span style="color:#E1E4E8;">._pending </span><span style="color:#F97583;">=</span><span style="color:#79B8FF;"> true</span><span style="color:#E1E4E8;">;</span></span>
<span class="line"><span style="color:#F97583;">        for</span><span style="color:#E1E4E8;"> (</span><span style="color:#F97583;">var</span><span style="color:#E1E4E8;"> i </span><span style="color:#F97583;">=</span><span style="color:#79B8FF;"> 0</span><span style="color:#E1E4E8;">, l </span><span style="color:#F97583;">=</span><span style="color:#E1E4E8;"> changes.</span><span style="color:#79B8FF;">length</span><span style="color:#E1E4E8;">; i </span><span style="color:#F97583;">&lt;</span><span style="color:#E1E4E8;"> l; i</span><span style="color:#F97583;">++</span><span style="color:#E1E4E8;">) {</span></span>
<span class="line"><span style="color:#79B8FF;">          this</span><span style="color:#E1E4E8;">.</span><span style="color:#B392F0;">trigger</span><span style="color:#E1E4E8;">(</span><span style="color:#9ECBFF;">&#39;change:&#39;</span><span style="color:#F97583;"> +</span><span style="color:#E1E4E8;"> changes[i], </span><span style="color:#79B8FF;">this</span><span style="color:#E1E4E8;">, current[changes[i]], options);</span></span>
<span class="line"><span style="color:#E1E4E8;">        }</span></span>
<span class="line"><span style="color:#E1E4E8;">      }</span></span>
<span class="line"></span>
<span class="line"><span style="color:#818e99;">      // You might be wondering why there&#39;s a \`while\` loop here. Changes can</span></span>
<span class="line"><span style="color:#818e99;">      // be recursively nested within \`&quot;change&quot;\` events.</span></span>
<span class="line"><span style="color:#F97583;">      if</span><span style="color:#E1E4E8;"> (changing) </span><span style="color:#F97583;">return</span><span style="color:#79B8FF;"> this</span><span style="color:#E1E4E8;">;</span></span>
<span class="line"><span style="color:#F97583;">      if</span><span style="color:#E1E4E8;"> (</span><span style="color:#F97583;">!</span><span style="color:#E1E4E8;">silent) {</span></span>
<span class="line"><span style="color:#F97583;">        while</span><span style="color:#E1E4E8;"> (</span><span style="color:#79B8FF;">this</span><span style="color:#E1E4E8;">._pending) {</span></span>
<span class="line"><span style="color:#79B8FF;">          this</span><span style="color:#E1E4E8;">._pending </span><span style="color:#F97583;">=</span><span style="color:#79B8FF;"> false</span><span style="color:#E1E4E8;">;</span></span>
<span class="line"><span style="color:#79B8FF;">          this</span><span style="color:#E1E4E8;">.</span><span style="color:#B392F0;">trigger</span><span style="color:#E1E4E8;">(</span><span style="color:#9ECBFF;">&#39;change&#39;</span><span style="color:#E1E4E8;">, </span><span style="color:#79B8FF;">this</span><span style="color:#E1E4E8;">, options);</span></span>
<span class="line"><span style="color:#E1E4E8;">        }</span></span>
<span class="line"><span style="color:#E1E4E8;">      }</span></span>
<span class="line"><span style="color:#79B8FF;">      this</span><span style="color:#E1E4E8;">._pending </span><span style="color:#F97583;">=</span><span style="color:#79B8FF;"> false</span><span style="color:#E1E4E8;">;</span></span>
<span class="line"><span style="color:#79B8FF;">      this</span><span style="color:#E1E4E8;">._changing </span><span style="color:#F97583;">=</span><span style="color:#79B8FF;"> false</span><span style="color:#E1E4E8;">;</span></span>
<span class="line"><span style="color:#F97583;">      return</span><span style="color:#79B8FF;"> this</span><span style="color:#E1E4E8;">;</span></span>
<span class="line"><span style="color:#E1E4E8;">    }</span></span></code></pre></div><p>2.YUI中的getter和setter</p><div class="language-javascript"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang">javascript</span><pre class="shiki github-dark" style="background-color:#24292e;color:#e1e4e8;" tabindex="0" dir="ltr"><code><span class="line"><span style="color:#B392F0;">	get</span><span style="color:#E1E4E8;"> : </span><span style="color:#F97583;">function</span><span style="color:#E1E4E8;">(</span><span style="color:#FFAB70;">name</span><span style="color:#E1E4E8;">) {</span></span>
<span class="line"><span style="color:#F97583;">        return</span><span style="color:#79B8FF;"> this</span><span style="color:#E1E4E8;">.</span><span style="color:#B392F0;">_getAttr</span><span style="color:#E1E4E8;">(name);</span></span>
<span class="line"><span style="color:#E1E4E8;">    },</span></span>
<span class="line"></span>
<span class="line"><span style="color:#B392F0;">	set</span><span style="color:#E1E4E8;"> : </span><span style="color:#F97583;">function</span><span style="color:#E1E4E8;">(</span><span style="color:#FFAB70;">name</span><span style="color:#E1E4E8;">, </span><span style="color:#FFAB70;">val</span><span style="color:#E1E4E8;">, </span><span style="color:#FFAB70;">opts</span><span style="color:#E1E4E8;">) {</span></span>
<span class="line"><span style="color:#F97583;">        return</span><span style="color:#79B8FF;"> this</span><span style="color:#E1E4E8;">.</span><span style="color:#B392F0;">_setAttr</span><span style="color:#E1E4E8;">(name, val, opts);</span></span>
<span class="line"><span style="color:#E1E4E8;">    },</span></span>
<span class="line"><span style="color:#818e99;">	//……</span></span></code></pre></div><p>get: <code>http://yuilibrary.com/yui/docs/api/files/attribute_js_AttributeCore.js.html#l343</code></p><p>Y.augment : <code>http://yuilibrary.com/yui/docs/api/files/oop_js_oop.js.html#l67</code></p><p>3.javascript中的getter和setter</p><div class="language-javascript"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang">javascript</span><pre class="shiki github-dark" style="background-color:#24292e;color:#e1e4e8;" tabindex="0" dir="ltr"><code><span class="line"><span style="color:#818e99;">    // 对象构造实现，javascript类库中最常用的方法</span></span>
<span class="line"><span style="color:#E1E4E8;">    </span></span>
<span class="line"><span style="color:#F97583;">    function</span><span style="color:#B392F0;"> Field</span><span style="color:#E1E4E8;">(</span><span style="color:#FFAB70;">val</span><span style="color:#E1E4E8;">){</span></span>
<span class="line"><span style="color:#F97583;">	    var</span><span style="color:#E1E4E8;"> value </span><span style="color:#F97583;">=</span><span style="color:#E1E4E8;"> val;</span></span>
<span class="line"><span style="color:#E1E4E8;">	       </span></span>
<span class="line"><span style="color:#79B8FF;">	    this</span><span style="color:#E1E4E8;">.</span><span style="color:#B392F0;">getValue</span><span style="color:#F97583;"> =</span><span style="color:#F97583;"> function</span><span style="color:#E1E4E8;">(){</span></span>
<span class="line"><span style="color:#F97583;">	    	return</span><span style="color:#E1E4E8;"> value;</span></span>
<span class="line"><span style="color:#E1E4E8;">	    };</span></span>
<span class="line"><span style="color:#E1E4E8;">	       </span></span>
<span class="line"><span style="color:#79B8FF;">	    this</span><span style="color:#E1E4E8;">.</span><span style="color:#B392F0;">setValue</span><span style="color:#F97583;"> =</span><span style="color:#F97583;"> function</span><span style="color:#E1E4E8;">(</span><span style="color:#FFAB70;">val</span><span style="color:#E1E4E8;">){</span></span>
<span class="line"><span style="color:#E1E4E8;">	    	value </span><span style="color:#F97583;">=</span><span style="color:#E1E4E8;"> val;</span></span>
<span class="line"><span style="color:#E1E4E8;">	    };</span></span>
<span class="line"><span style="color:#E1E4E8;">    } </span></span>
<span class="line"><span style="color:#E1E4E8;">    </span></span>
<span class="line"><span style="color:#818e99;">    // 模拟“hidden value property” </span></span>
<span class="line"><span style="color:#E1E4E8;">    </span></span>
<span class="line"><span style="color:#F97583;">    function</span><span style="color:#B392F0;"> Field</span><span style="color:#E1E4E8;">(</span><span style="color:#FFAB70;">val</span><span style="color:#E1E4E8;">){</span></span>
<span class="line"><span style="color:#F97583;">    	var</span><span style="color:#E1E4E8;"> value </span><span style="color:#F97583;">=</span><span style="color:#E1E4E8;"> val;</span></span>
<span class="line"><span style="color:#E1E4E8;">       </span></span>
<span class="line"><span style="color:#79B8FF;">	    this</span><span style="color:#E1E4E8;">.</span><span style="color:#B392F0;">__defineGetter__</span><span style="color:#E1E4E8;">(</span><span style="color:#9ECBFF;">&quot;value&quot;</span><span style="color:#E1E4E8;">, </span><span style="color:#F97583;">function</span><span style="color:#E1E4E8;">(){</span></span>
<span class="line"><span style="color:#F97583;">	    	return</span><span style="color:#E1E4E8;"> value;</span></span>
<span class="line"><span style="color:#E1E4E8;">	    });</span></span>
<span class="line"><span style="color:#E1E4E8;">	       </span></span>
<span class="line"><span style="color:#79B8FF;">	    this</span><span style="color:#E1E4E8;">.</span><span style="color:#B392F0;">__defineSetter__</span><span style="color:#E1E4E8;">(</span><span style="color:#9ECBFF;">&quot;value&quot;</span><span style="color:#E1E4E8;">, </span><span style="color:#F97583;">function</span><span style="color:#E1E4E8;">(</span><span style="color:#FFAB70;">val</span><span style="color:#E1E4E8;">){</span></span>
<span class="line"><span style="color:#E1E4E8;">	    	value </span><span style="color:#F97583;">=</span><span style="color:#E1E4E8;"> val;</span></span>
<span class="line"><span style="color:#E1E4E8;">	    });</span></span>
<span class="line"><span style="color:#E1E4E8;">    }</span></span>
<span class="line"><span style="color:#E1E4E8;">    </span></span>
<span class="line"><span style="color:#818e99;">    // es6 是实现</span></span>
<span class="line"><span style="color:#F97583;">    function</span><span style="color:#B392F0;"> Field</span><span style="color:#E1E4E8;">(</span><span style="color:#FFAB70;">val</span><span style="color:#E1E4E8;">){</span></span>
<span class="line"><span style="color:#79B8FF;">    	this</span><span style="color:#E1E4E8;">.value </span><span style="color:#F97583;">=</span><span style="color:#E1E4E8;"> val;</span></span>
<span class="line"><span style="color:#E1E4E8;">    }</span></span>
<span class="line"><span style="color:#E1E4E8;">     </span></span>
<span class="line"><span style="color:#79B8FF;">    Field</span><span style="color:#E1E4E8;">.</span><span style="color:#79B8FF;">prototype</span><span style="color:#F97583;"> =</span><span style="color:#E1E4E8;"> {</span></span>
<span class="line"><span style="color:#F97583;">	    get</span><span style="color:#B392F0;"> value</span><span style="color:#E1E4E8;">(){</span></span>
<span class="line"><span style="color:#F97583;">	    	return</span><span style="color:#79B8FF;"> this</span><span style="color:#E1E4E8;">._value;</span></span>
<span class="line"><span style="color:#E1E4E8;">	    },</span></span>
<span class="line"><span style="color:#F97583;">	    set</span><span style="color:#B392F0;"> value</span><span style="color:#E1E4E8;">(</span><span style="color:#FFAB70;">val</span><span style="color:#E1E4E8;">){</span></span>
<span class="line"><span style="color:#79B8FF;">	    	this</span><span style="color:#E1E4E8;">._value </span><span style="color:#F97583;">=</span><span style="color:#E1E4E8;"> val;</span></span>
<span class="line"><span style="color:#E1E4E8;">	    }</span></span>
<span class="line"><span style="color:#E1E4E8;">    };</span></span></code></pre></div><p>4.java中的getter和setter</p><div class="language-javascript"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang">javascript</span><pre class="shiki github-dark" style="background-color:#24292e;color:#e1e4e8;" tabindex="0" dir="ltr"><code><span class="line"><span style="color:#E1E4E8;">    public </span><span style="color:#F97583;">class</span><span style="color:#B392F0;"> TestGetterSetter</span><span style="color:#E1E4E8;"> { </span><span style="color:#818e99;">//TestGetterSetter.class</span></span>
<span class="line"><span style="color:#E1E4E8;">    	</span></span>
<span class="line"><span style="color:#F97583;">    	private</span><span style="color:#E1E4E8;"> String </span><span style="color:#FFAB70;">name</span><span style="color:#E1E4E8;"> ;</span></span>
<span class="line"><span style="color:#E1E4E8;">    </span></span>
<span class="line"><span style="color:#F97583;">    	public</span><span style="color:#F97583;"> void</span><span style="color:#B392F0;"> setName</span><span style="color:#E1E4E8;">(</span><span style="color:#FFAB70;">String</span><span style="color:#FFAB70;"> name</span><span style="color:#E1E4E8;">){</span></span>
<span class="line"><span style="color:#F97583;">    		if</span><span style="color:#E1E4E8;">(</span><span style="color:#79B8FF;">this</span><span style="color:#E1E4E8;">.name </span><span style="color:#F97583;">!=</span><span style="color:#E1E4E8;"> name){</span></span>
<span class="line"><span style="color:#E1E4E8;">    			System.out.</span><span style="color:#B392F0;">println</span><span style="color:#E1E4E8;">(</span><span style="color:#9ECBFF;">&quot;name is changeing!&quot;</span><span style="color:#E1E4E8;">);</span></span>
<span class="line"><span style="color:#79B8FF;">    			this</span><span style="color:#E1E4E8;">.name </span><span style="color:#F97583;">=</span><span style="color:#E1E4E8;"> name ;</span></span>
<span class="line"><span style="color:#818e99;">    			// trigger change  event</span></span>
<span class="line"><span style="color:#E1E4E8;">    		}</span></span>
<span class="line"><span style="color:#E1E4E8;">    </span></span>
<span class="line"><span style="color:#E1E4E8;">    }</span></span>
<span class="line"><span style="color:#E1E4E8;">    </span></span>
<span class="line"><span style="color:#F97583;">    public</span><span style="color:#E1E4E8;"> String </span><span style="color:#B392F0;">getName</span><span style="color:#E1E4E8;">(</span><span style="color:#FFAB70;">String</span><span style="color:#FFAB70;"> name</span><span style="color:#E1E4E8;">){</span></span>
<span class="line"><span style="color:#F97583;">	    if</span><span style="color:#E1E4E8;"> (</span><span style="color:#79B8FF;">this</span><span style="color:#E1E4E8;">.name </span><span style="color:#F97583;">==</span><span style="color:#79B8FF;"> null</span><span style="color:#E1E4E8;"> ){</span></span>
<span class="line"><span style="color:#B392F0;">	    setName</span><span style="color:#E1E4E8;">(</span><span style="color:#9ECBFF;">&quot;Guest&quot;</span><span style="color:#E1E4E8;">);</span></span>
<span class="line"><span style="color:#E1E4E8;">	    }</span></span>
<span class="line"><span style="color:#F97583;">	    return</span><span style="color:#79B8FF;"> this</span><span style="color:#E1E4E8;">.name ;</span></span>
<span class="line"><span style="color:#E1E4E8;">    }</span></span>
<span class="line"><span style="color:#E1E4E8;">    </span></span>
<span class="line"><span style="color:#F97583;">    	public</span><span style="color:#E1E4E8;"> String </span><span style="color:#B392F0;">getName</span><span style="color:#E1E4E8;">() {</span></span>
<span class="line"><span style="color:#F97583;">    		return</span><span style="color:#E1E4E8;"> name;</span></span>
<span class="line"><span style="color:#E1E4E8;">    	}</span></span>
<span class="line"><span style="color:#E1E4E8;">    }</span></span>
<span class="line"></span>
<span class="line"></span>
<span class="line"><span style="color:#E1E4E8;">    public </span><span style="color:#F97583;">class</span><span style="color:#B392F0;"> TestMain</span><span style="color:#E1E4E8;"> { </span><span style="color:#818e99;">//TestMain.class</span></span>
<span class="line"><span style="color:#E1E4E8;">    	TestGetterSetter </span><span style="color:#FFAB70;">tb</span><span style="color:#E1E4E8;"> ;</span></span>
<span class="line"><span style="color:#E1E4E8;">    </span></span>
<span class="line"><span style="color:#F97583;">    	public</span><span style="color:#F97583;"> static</span><span style="color:#F97583;"> void</span><span style="color:#B392F0;"> main</span><span style="color:#E1E4E8;">(</span><span style="color:#FFAB70;">String</span><span style="color:#E1E4E8;">[] </span><span style="color:#FFAB70;">args</span><span style="color:#E1E4E8;">) {</span></span>
<span class="line"><span style="color:#E1E4E8;">    		</span></span>
<span class="line"><span style="color:#F97583;">    		new</span><span style="color:#B392F0;"> TestMain</span><span style="color:#E1E4E8;">().</span><span style="color:#B392F0;">todo</span><span style="color:#E1E4E8;">();</span></span>
<span class="line"><span style="color:#818e99;">    		// TODO Auto-generated method stub</span></span>
<span class="line"><span style="color:#E1E4E8;">    </span></span>
<span class="line"><span style="color:#E1E4E8;">    	}</span></span>
<span class="line"><span style="color:#F97583;">    	public</span><span style="color:#B392F0;"> TestMain</span><span style="color:#E1E4E8;">(){ </span><span style="color:#818e99;">// init</span></span>
<span class="line"><span style="color:#E1E4E8;">    		</span></span>
<span class="line"><span style="color:#79B8FF;">    		 super</span><span style="color:#E1E4E8;">();</span></span>
<span class="line"><span style="color:#E1E4E8;">    		 System.out.</span><span style="color:#B392F0;">println</span><span style="color:#E1E4E8;">(</span><span style="color:#9ECBFF;">&quot;init TestMain !!&quot;</span><span style="color:#E1E4E8;">);</span></span>
<span class="line"><span style="color:#E1E4E8;">    	}</span></span>
<span class="line"><span style="color:#F97583;">    	public</span><span style="color:#F97583;"> void</span><span style="color:#B392F0;"> todo</span><span style="color:#E1E4E8;">(){</span></span>
<span class="line"><span style="color:#E1E4E8;">    		 tb  </span><span style="color:#F97583;">=</span><span style="color:#F97583;">  new</span><span style="color:#B392F0;"> TestGetterSetter</span><span style="color:#E1E4E8;">();</span></span>
<span class="line"><span style="color:#E1E4E8;">    		 tb.</span><span style="color:#B392F0;">setName</span><span style="color:#E1E4E8;">(</span><span style="color:#9ECBFF;">&quot;caicai&quot;</span><span style="color:#E1E4E8;">);</span></span>
<span class="line"><span style="color:#E1E4E8;">    		 System.out.</span><span style="color:#B392F0;">println</span><span style="color:#E1E4E8;">(tb.</span><span style="color:#B392F0;">getName</span><span style="color:#E1E4E8;">());</span></span>
<span class="line"><span style="color:#E1E4E8;">    	}</span></span>
<span class="line"><span style="color:#E1E4E8;">    </span></span>
<span class="line"><span style="color:#E1E4E8;">    }</span></span></code></pre></div><p>总结：</p><p>用function封装存储规则，在set，get中嵌入pub/sub模式实现 事件触发。</p><p>参考文献：</p><p>1.<a href="http://ejohn.org/blog/javascript-getters-and-setters/" target="_blank" rel="noreferrer">http://ejohn.org/blog/javascript-getters-and-setters/</a></p><p>2.javascript权威指南 6.6 属性getter和setter</p><p>-EOF-</p>`,17)]])}var s=r(a,[[`render`,o]]);export{i as __pageData,s as default};