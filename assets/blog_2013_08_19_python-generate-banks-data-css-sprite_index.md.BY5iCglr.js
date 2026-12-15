import{O as e,R as t,k as n,t as r}from"./chunks/framework.CqrOFMGb.js";var i=JSON.parse(`{"title":"python银行数据渲染css sprite","description":"","frontmatter":{"layout":"post","title":"python银行数据渲染css sprite","date":"2013-08-19 13:44:09 +0800","comments":true,"categories":"python","statement":true,"keywords":"python, shell"},"headers":[],"relativePath":"blog/2013/08/19/python-generate-banks-data-css-sprite/index.md","filePath":"_posts/2013-08-19-python-generate-banks-data-css-sprite.md"}`),a={name:`blog/2013/08/19/python-generate-banks-data-css-sprite/index.md`};function o(r,i,a,o,s,c){return t(),e(`div`,null,[...i[0]||=[n(`<p>前端处理重复列表类型数据都是十分繁琐的，让我们一劳永日吧。</p><p>银行类表，航空公司列表,……</p><div class="language-py"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang">py</span><pre class="shiki github-dark" style="background-color:#24292e;color:#e1e4e8;" tabindex="0" dir="ltr"><code><span class="line"><span style="color:#818e99;"># encoding: utf-8</span></span>
<span class="line"><span style="color:#F97583;">import</span><span style="color:#E1E4E8;"> os</span></span>
<span class="line"><span style="color:#F97583;">import</span><span style="color:#E1E4E8;"> urllib2</span></span>
<span class="line"><span style="color:#F97583;">import</span><span style="color:#E1E4E8;"> ConfigParser</span></span>
<span class="line"><span style="color:#F97583;">import</span><span style="color:#E1E4E8;"> time</span></span>
<span class="line"><span style="color:#F97583;">import</span><span style="color:#E1E4E8;"> msvcrt</span></span>
<span class="line"><span style="color:#E1E4E8;"> </span></span>
<span class="line"><span style="color:#E1E4E8;"> </span></span>
<span class="line"><span style="color:#F97583;">def</span><span style="color:#B392F0;"> log</span><span style="color:#E1E4E8;">(tips,exit </span><span style="color:#F97583;">=</span><span style="color:#79B8FF;"> False</span><span style="color:#E1E4E8;">):</span></span>
<span class="line"><span style="color:#79B8FF;">    print</span><span style="color:#79B8FF;"> str</span><span style="color:#E1E4E8;">(tips)</span></span>
<span class="line"><span style="color:#E1E4E8;"> </span></span>
<span class="line"><span style="color:#F97583;">    if</span><span style="color:#79B8FF;"> exit</span><span style="color:#E1E4E8;">:</span></span>
<span class="line"><span style="color:#E1E4E8;">        msvcrt.getch()</span></span>
<span class="line"><span style="color:#E1E4E8;"> </span></span>
<span class="line"><span style="color:#F97583;">class</span><span style="color:#B392F0;"> BuildBank</span><span style="color:#E1E4E8;">(</span><span style="color:#79B8FF;">object</span><span style="color:#E1E4E8;">):</span></span>
<span class="line"><span style="color:#9ECBFF;">    &quot;&quot;&quot;docstring for BuildBank&quot;&quot;&quot;</span></span>
<span class="line"><span style="color:#E1E4E8;"> </span></span>
<span class="line"><span style="color:#F97583;">    def</span><span style="color:#79B8FF;"> __init__</span><span style="color:#E1E4E8;">(self):</span></span>
<span class="line"><span style="color:#79B8FF;">        super</span><span style="color:#E1E4E8;">(BuildBank, </span><span style="color:#79B8FF;">self</span><span style="color:#E1E4E8;">).</span><span style="color:#79B8FF;">__init__</span><span style="color:#E1E4E8;">()</span></span>
<span class="line"><span style="color:#E1E4E8;"> </span></span>
<span class="line"><span style="color:#79B8FF;">        self</span><span style="color:#E1E4E8;">.templatePath </span><span style="color:#F97583;">=</span><span style="color:#FFAB70;"> raw_input</span><span style="color:#E1E4E8;">(</span><span style="color:#9ECBFF;">&quot;please input your template Path in &#39;config.ini&#39; file :&quot;</span><span style="color:#E1E4E8;">)   </span><span style="color:#818e99;">#&quot;default&quot;</span></span>
<span class="line"><span style="color:#E1E4E8;"> </span></span>
<span class="line"><span style="color:#F97583;">        if</span><span style="color:#F97583;"> not</span><span style="color:#E1E4E8;"> os.path.exists(</span><span style="color:#79B8FF;">self</span><span style="color:#E1E4E8;">.templatePath):</span></span>
<span class="line"><span style="color:#E1E4E8;">            os.makedirs(</span><span style="color:#79B8FF;">self</span><span style="color:#E1E4E8;">.templatePath)</span></span>
<span class="line"><span style="color:#E1E4E8;"> </span></span>
<span class="line"><span style="color:#79B8FF;">        self</span><span style="color:#E1E4E8;">.getConfig()</span></span>
<span class="line"><span style="color:#E1E4E8;"> </span></span>
<span class="line"><span style="color:#F97583;">        if</span><span style="color:#79B8FF;"> self</span><span style="color:#E1E4E8;">.isgetPic </span><span style="color:#F97583;">==</span><span style="color:#79B8FF;"> True</span><span style="color:#E1E4E8;"> :</span></span>
<span class="line"><span style="color:#79B8FF;">            self</span><span style="color:#E1E4E8;">.getPic(</span><span style="color:#79B8FF;">self</span><span style="color:#E1E4E8;">.remoteUrl)</span></span>
<span class="line"><span style="color:#E1E4E8;"> </span></span>
<span class="line"><span style="color:#79B8FF;">        self</span><span style="color:#E1E4E8;">.render()</span></span>
<span class="line"><span style="color:#E1E4E8;"> </span></span>
<span class="line"><span style="color:#F97583;">    def</span><span style="color:#B392F0;"> getConfig</span><span style="color:#E1E4E8;">(self):</span></span>
<span class="line"><span style="color:#E1E4E8;"> </span></span>
<span class="line"><span style="color:#E1E4E8;">        now </span><span style="color:#F97583;">=</span><span style="color:#79B8FF;"> str</span><span style="color:#E1E4E8;">(time.time() )</span></span>
<span class="line"><span style="color:#E1E4E8;">        fileName </span><span style="color:#F97583;">=</span><span style="color:#9ECBFF;"> &quot;bank_alipay_&quot;</span><span style="color:#F97583;">+</span><span style="color:#E1E4E8;"> now </span><span style="color:#F97583;">+</span><span style="color:#9ECBFF;">&quot;.html&quot;</span></span>
<span class="line"><span style="color:#E1E4E8;">        pngName </span><span style="color:#F97583;">=</span><span style="color:#9ECBFF;"> &quot;bank_alipay_&quot;</span><span style="color:#F97583;">+</span><span style="color:#E1E4E8;"> now </span><span style="color:#F97583;">+</span><span style="color:#9ECBFF;">&quot;.png&quot;</span></span>
<span class="line"><span style="color:#E1E4E8;"> </span></span>
<span class="line"><span style="color:#E1E4E8;"> </span></span>
<span class="line"><span style="color:#E1E4E8;">        cf </span><span style="color:#F97583;">=</span><span style="color:#E1E4E8;"> ConfigParser.ConfigParser()</span></span>
<span class="line"><span style="color:#E1E4E8;">        cf.read(</span><span style="color:#9ECBFF;">&quot;config.ini&quot;</span><span style="color:#E1E4E8;">)</span></span>
<span class="line"><span style="color:#79B8FF;">        self</span><span style="color:#E1E4E8;">.allBank </span><span style="color:#F97583;">=</span><span style="color:#E1E4E8;"> cf.get(</span><span style="color:#9ECBFF;">&quot;main&quot;</span><span style="color:#E1E4E8;">, </span><span style="color:#9ECBFF;">&quot;allBank&quot;</span><span style="color:#E1E4E8;">)</span></span>
<span class="line"><span style="color:#E1E4E8;"> </span></span>
<span class="line"><span style="color:#79B8FF;">        self</span><span style="color:#E1E4E8;">.template </span><span style="color:#F97583;">=</span><span style="color:#E1E4E8;"> cf.get(</span><span style="color:#9ECBFF;">&quot;template&quot;</span><span style="color:#E1E4E8;">,</span><span style="color:#79B8FF;">self</span><span style="color:#E1E4E8;">.templatePath)</span></span>
<span class="line"><span style="color:#79B8FF;">        self</span><span style="color:#E1E4E8;">.bankList </span><span style="color:#F97583;">=</span><span style="color:#E1E4E8;"> cf.get(</span><span style="color:#9ECBFF;">&quot;banklist&quot;</span><span style="color:#E1E4E8;">,</span><span style="color:#79B8FF;">self</span><span style="color:#E1E4E8;">.templatePath)</span></span>
<span class="line"><span style="color:#E1E4E8;">         </span></span>
<span class="line"><span style="color:#E1E4E8;"> </span></span>
<span class="line"><span style="color:#79B8FF;">        self</span><span style="color:#E1E4E8;">.fileName </span><span style="color:#F97583;">=</span><span style="color:#E1E4E8;"> cf.get(</span><span style="color:#9ECBFF;">&quot;main&quot;</span><span style="color:#E1E4E8;">, </span><span style="color:#9ECBFF;">&quot;fileName&quot;</span><span style="color:#E1E4E8;">) </span><span style="color:#F97583;">or</span><span style="color:#E1E4E8;"> fileName</span></span>
<span class="line"><span style="color:#79B8FF;">        self</span><span style="color:#E1E4E8;">.pngName </span><span style="color:#F97583;">=</span><span style="color:#E1E4E8;"> cf.get(</span><span style="color:#9ECBFF;">&quot;main&quot;</span><span style="color:#E1E4E8;">, </span><span style="color:#9ECBFF;">&quot;pngName&quot;</span><span style="color:#E1E4E8;">) </span><span style="color:#F97583;">or</span><span style="color:#E1E4E8;"> pngName</span></span>
<span class="line"><span style="color:#79B8FF;">        self</span><span style="color:#E1E4E8;">.size </span><span style="color:#F97583;">=</span><span style="color:#E1E4E8;"> cf.getint(</span><span style="color:#9ECBFF;">&quot;main&quot;</span><span style="color:#E1E4E8;">, </span><span style="color:#9ECBFF;">&quot;size&quot;</span><span style="color:#E1E4E8;">)</span></span>
<span class="line"><span style="color:#E1E4E8;"> </span></span>
<span class="line"><span style="color:#E1E4E8;"> </span></span>
<span class="line"><span style="color:#79B8FF;">        self</span><span style="color:#E1E4E8;">.isgetPic </span><span style="color:#F97583;">=</span><span style="color:#E1E4E8;">  cf.getboolean(</span><span style="color:#9ECBFF;">&quot;main&quot;</span><span style="color:#E1E4E8;">, </span><span style="color:#9ECBFF;">&quot;isgetPic&quot;</span><span style="color:#E1E4E8;">)</span></span>
<span class="line"><span style="color:#79B8FF;">        self</span><span style="color:#E1E4E8;">.remoteUrl </span><span style="color:#F97583;">=</span><span style="color:#E1E4E8;"> cf.get(</span><span style="color:#9ECBFF;">&quot;main&quot;</span><span style="color:#E1E4E8;">,</span><span style="color:#9ECBFF;">&quot;remoteUrl&quot;</span><span style="color:#E1E4E8;">).format(</span><span style="color:#FFAB70;">allbank</span><span style="color:#F97583;"> =</span><span style="color:#79B8FF;"> self</span><span style="color:#E1E4E8;">.allBank,</span><span style="color:#FFAB70;">stamp</span><span style="color:#F97583;"> =</span><span style="color:#79B8FF;"> int</span><span style="color:#E1E4E8;">(time.time()))</span></span>
<span class="line"><span style="color:#E1E4E8;">         </span></span>
<span class="line"><span style="color:#F97583;">    def</span><span style="color:#B392F0;"> getPic</span><span style="color:#E1E4E8;">(self,url):</span></span>
<span class="line"><span style="color:#E1E4E8;"> </span></span>
<span class="line"><span style="color:#E1E4E8;">        _absPngName </span><span style="color:#F97583;">=</span><span style="color:#E1E4E8;"> os.path.join(</span><span style="color:#79B8FF;">self</span><span style="color:#E1E4E8;">.templatePath,</span><span style="color:#79B8FF;">self</span><span style="color:#E1E4E8;">.pngName)</span></span>
<span class="line"><span style="color:#E1E4E8;"> </span></span>
<span class="line"><span style="color:#F97583;">        if</span><span style="color:#E1E4E8;"> os.path.isfile(_absPngName) : </span><span style="color:#F97583;">return</span><span style="color:#79B8FF;"> False</span></span>
<span class="line"><span style="color:#E1E4E8;">        headers</span><span style="color:#F97583;">=</span><span style="color:#E1E4E8;">{</span><span style="color:#9ECBFF;">&#39;User-Agent&#39;</span><span style="color:#E1E4E8;">: </span><span style="color:#9ECBFF;">&quot;Mozilla/5.0 (Windows NT 6.2; WOW64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/28.0.1500.95 Safari/537.36&quot;</span><span style="color:#E1E4E8;">}</span></span>
<span class="line"><span style="color:#E1E4E8;">         </span></span>
<span class="line"><span style="color:#E1E4E8;">        log(</span><span style="color:#9ECBFF;">&quot;start getting remote pic...&quot;</span><span style="color:#E1E4E8;">)</span></span>
<span class="line"><span style="color:#E1E4E8;"> </span></span>
<span class="line"><span style="color:#E1E4E8;">        imgRequest </span><span style="color:#F97583;">=</span><span style="color:#E1E4E8;"> urllib2.Request(url,</span><span style="color:#FFAB70;">headers</span><span style="color:#F97583;">=</span><span style="color:#E1E4E8;">headers)</span><span style="color:#FDAEB7;font-style:italic;">;</span></span>
<span class="line"><span style="color:#E1E4E8;">        imgData </span><span style="color:#F97583;">=</span><span style="color:#E1E4E8;"> urllib2.urlopen(imgRequest).read()</span></span>
<span class="line"><span style="color:#E1E4E8;">         </span></span>
<span class="line"><span style="color:#E1E4E8;">        output </span><span style="color:#F97583;">=</span><span style="color:#79B8FF;">open</span><span style="color:#E1E4E8;">(_absPngName,</span><span style="color:#9ECBFF;">&quot;wb&quot;</span><span style="color:#E1E4E8;">)</span></span>
<span class="line"><span style="color:#E1E4E8;">        output.write(imgData)</span></span>
<span class="line"><span style="color:#E1E4E8;">        output.close()</span></span>
<span class="line"><span style="color:#E1E4E8;"> </span></span>
<span class="line"><span style="color:#E1E4E8;">        log (</span><span style="color:#9ECBFF;">&quot;complate getting remote pic...&quot;</span><span style="color:#E1E4E8;">)</span></span>
<span class="line"><span style="color:#E1E4E8;"> </span></span>
<span class="line"><span style="color:#F97583;">    def</span><span style="color:#B392F0;"> renderCss</span><span style="color:#E1E4E8;">(self):</span></span>
<span class="line"><span style="color:#E1E4E8;">        allbankclass_tmpl </span><span style="color:#F97583;">=</span><span style="color:#9ECBFF;"> &quot;.bank_</span><span style="color:#79B8FF;">{bank}</span><span style="color:#9ECBFF;">&quot;</span></span>
<span class="line"><span style="color:#818e99;">        # 所有银行 class 名 集合 模板</span></span>
<span class="line"><span style="color:#E1E4E8;">        eachbankclass_tmpl </span><span style="color:#F97583;">=</span><span style="color:#9ECBFF;"> &quot;</span><span style="color:#79B8FF;">\\t</span><span style="color:#9ECBFF;">.bank_</span><span style="color:#79B8FF;">{bank}</span><span style="color:#79B8FF;"> {{</span><span style="color:#9ECBFF;"> background-position: 0 </span><span style="color:#79B8FF;">{posy}</span><span style="color:#9ECBFF;">; </span><span style="color:#79B8FF;">}}</span><span style="color:#9ECBFF;">&quot;</span></span>
<span class="line"><span style="color:#818e99;">        # 单个银行  class 名 模板</span></span>
<span class="line"><span style="color:#E1E4E8;"> </span></span>
<span class="line"><span style="color:#E1E4E8;"> </span></span>
<span class="line"><span style="color:#E1E4E8;">        _style </span><span style="color:#F97583;">=</span><span style="color:#9ECBFF;"> &quot;&quot;</span></span>
<span class="line"><span style="color:#E1E4E8;">        _banklist </span><span style="color:#F97583;">=</span><span style="color:#79B8FF;"> self</span><span style="color:#E1E4E8;">.allBank.lower().split(</span><span style="color:#9ECBFF;">&#39;,&#39;</span><span style="color:#E1E4E8;">)</span></span>
<span class="line"><span style="color:#E1E4E8;">        _size </span><span style="color:#F97583;">=</span><span style="color:#79B8FF;"> self</span><span style="color:#E1E4E8;">.size</span></span>
<span class="line"><span style="color:#E1E4E8;"> </span></span>
<span class="line"><span style="color:#E1E4E8;">        allbankclass </span><span style="color:#F97583;">=</span><span style="color:#E1E4E8;"> []</span></span>
<span class="line"><span style="color:#E1E4E8;">        eachbankclass </span><span style="color:#F97583;">=</span><span style="color:#E1E4E8;"> []</span></span>
<span class="line"><span style="color:#E1E4E8;"> </span></span>
<span class="line"><span style="color:#F97583;">        for</span><span style="color:#E1E4E8;"> i </span><span style="color:#F97583;">in</span><span style="color:#79B8FF;">  range</span><span style="color:#E1E4E8;">(</span><span style="color:#79B8FF;">len</span><span style="color:#E1E4E8;">(_banklist)):</span></span>
<span class="line"><span style="color:#E1E4E8;">            allbankclass.append( allbankclass_tmpl.format(</span><span style="color:#FFAB70;">bank</span><span style="color:#F97583;">=</span><span style="color:#E1E4E8;">_banklist[i]) )</span></span>
<span class="line"><span style="color:#E1E4E8;">            eachbankclass.append( eachbankclass_tmpl.format(</span><span style="color:#FFAB70;">bank</span><span style="color:#F97583;">=</span><span style="color:#E1E4E8;">_banklist[i],</span><span style="color:#FFAB70;">posy</span><span style="color:#F97583;">=</span><span style="color:#79B8FF;">  str</span><span style="color:#E1E4E8;">(</span><span style="color:#F97583;">-</span><span style="color:#E1E4E8;"> i </span><span style="color:#F97583;">*</span><span style="color:#E1E4E8;"> _size) </span><span style="color:#F97583;">+</span><span style="color:#9ECBFF;"> &quot;px&quot;</span><span style="color:#F97583;"> if</span><span style="color:#E1E4E8;"> i </span><span style="color:#F97583;">&gt;</span><span style="color:#79B8FF;"> 0</span><span style="color:#F97583;"> else</span><span style="color:#79B8FF;"> str</span><span style="color:#E1E4E8;">(</span><span style="color:#F97583;">-</span><span style="color:#E1E4E8;"> i </span><span style="color:#F97583;">*</span><span style="color:#E1E4E8;"> _size)))</span></span>
<span class="line"><span style="color:#F97583;">        else</span><span style="color:#E1E4E8;"> :</span></span>
<span class="line"><span style="color:#E1E4E8;">            _style </span><span style="color:#F97583;">=</span><span style="color:#9ECBFF;"> &#39;&#39;&#39;</span></span>
<span class="line"><span style="color:#9ECBFF;">            .bank_list li {</span></span>
<span class="line"><span style="color:#9ECBFF;">                float: left;</span></span>
<span class="line"><span style="color:#9ECBFF;">                padding: 10px 0;</span></span>
<span class="line"><span style="color:#9ECBFF;">                width: 180px;</span></span>
<span class="line"><span style="color:#9ECBFF;">                overflow: hidden;</span></span>
<span class="line"><span style="color:#9ECBFF;">            }</span></span>
<span class="line"><span style="color:#9ECBFF;">            .bank_list li .radio{</span></span>
<span class="line"><span style="color:#9ECBFF;">                float: left;</span></span>
<span class="line"><span style="color:#9ECBFF;">                margin: 8px 2px 0 2px;</span></span>
<span class="line"><span style="color:#9ECBFF;">            }</span></span>
<span class="line"><span style="color:#9ECBFF;">            .bank_list li .bank_label{ float: left; border:1px solid #e2e2e2; }</span></span>
<span class="line"><span style="color:#9ECBFF;">            .bank_list li .hover,.bank_list li .checked{</span></span>
<span class="line"><span style="color:#9ECBFF;">                border:1px solid #F60;</span></span>
<span class="line"><span style="color:#9ECBFF;">            }</span></span>
<span class="line"><span style="color:#9ECBFF;">            &#39;&#39;&#39;</span><span style="color:#F97583;"> +</span><span style="color:#9ECBFF;"> &quot;,&quot;</span><span style="color:#E1E4E8;">.join(allbankclass) </span><span style="color:#F97583;">+</span><span style="color:#9ECBFF;"> &#39;&#39;&#39;</span></span>
<span class="line"><span style="color:#9ECBFF;">            { width: 126px;  height: 36px; background-image:url(</span></span>
<span class="line"><span style="color:#9ECBFF;">            &#39;&#39;&#39;</span><span style="color:#F97583;">+</span><span style="color:#79B8FF;"> self</span><span style="color:#E1E4E8;">.pngName </span><span style="color:#F97583;">+</span><span style="color:#9ECBFF;"> &#39;&#39;&#39;</span></span>
<span class="line"><span style="color:#9ECBFF;">            ); background-repeat:no-repeat; cursor: pointer; display:block; }</span></span>
<span class="line"><span style="color:#9ECBFF;">            &#39;&#39;&#39;</span><span style="color:#F97583;"> +</span><span style="color:#9ECBFF;"> &quot;</span><span style="color:#79B8FF;">\\n</span><span style="color:#9ECBFF;">&quot;</span><span style="color:#E1E4E8;">.join(eachbankclass)</span></span>
<span class="line"><span style="color:#F97583;">        return</span><span style="color:#E1E4E8;"> _style</span></span>
<span class="line"><span style="color:#E1E4E8;"> </span></span>
<span class="line"><span style="color:#F97583;">    def</span><span style="color:#B392F0;"> renderList</span><span style="color:#E1E4E8;">(self,receivbank):</span></span>
<span class="line"><span style="color:#E1E4E8;">        body </span><span style="color:#F97583;">=</span><span style="color:#9ECBFF;"> &quot;&quot;</span></span>
<span class="line"><span style="color:#F97583;">        for</span><span style="color:#E1E4E8;"> i </span><span style="color:#F97583;">in</span><span style="color:#E1E4E8;"> receivbank.lower().split(</span><span style="color:#9ECBFF;">&#39;,&#39;</span><span style="color:#E1E4E8;">) :</span></span>
<span class="line"><span style="color:#E1E4E8;">            body </span><span style="color:#F97583;">+=</span><span style="color:#79B8FF;"> self</span><span style="color:#E1E4E8;">.template.format(</span><span style="color:#FFAB70;">bank</span><span style="color:#F97583;">=</span><span style="color:#E1E4E8;">i)</span></span>
<span class="line"><span style="color:#F97583;">        return</span><span style="color:#E1E4E8;"> body</span></span>
<span class="line"><span style="color:#E1E4E8;"> </span></span>
<span class="line"><span style="color:#F97583;">    def</span><span style="color:#B392F0;"> render</span><span style="color:#E1E4E8;">(self):</span></span>
<span class="line"><span style="color:#E1E4E8;"> </span></span>
<span class="line"><span style="color:#E1E4E8;">        style </span><span style="color:#F97583;">=</span><span style="color:#79B8FF;"> self</span><span style="color:#E1E4E8;">.renderCss()</span></span>
<span class="line"><span style="color:#E1E4E8;">         </span></span>
<span class="line"><span style="color:#E1E4E8;">        head </span><span style="color:#F97583;">=</span><span style="color:#9ECBFF;"> &#39;&#39;&#39;</span></span>
<span class="line"><span style="color:#9ECBFF;">            &lt;!doctype html&gt;</span></span>
<span class="line"><span style="color:#9ECBFF;">            &lt;html lang=&quot;en&quot;&gt;</span></span>
<span class="line"><span style="color:#9ECBFF;">            &lt;head&gt;</span></span>
<span class="line"><span style="color:#9ECBFF;">                &lt;meta charset=&quot;UTF-8&quot;&gt;</span></span>
<span class="line"><span style="color:#9ECBFF;">                &lt;title&gt;Document&lt;/title&gt;</span></span>
<span class="line"><span style="color:#9ECBFF;">                &lt;script src=&quot;http://code.jquery.com/jquery-1.7.2.js&quot; &gt;&lt;/script&gt;</span></span>
<span class="line"><span style="color:#9ECBFF;">                &lt;style&gt;</span></span>
<span class="line"><span style="color:#9ECBFF;">            &#39;&#39;&#39;</span><span style="color:#F97583;">+</span><span style="color:#E1E4E8;"> style </span><span style="color:#F97583;">+</span><span style="color:#9ECBFF;">&#39;&#39;&#39;</span></span>
<span class="line"><span style="color:#9ECBFF;">                &lt;/style&gt;</span></span>
<span class="line"><span style="color:#9ECBFF;">            &lt;/head&gt;</span></span>
<span class="line"><span style="color:#9ECBFF;">            &lt;body&gt;</span></span>
<span class="line"><span style="color:#9ECBFF;">                &lt;ul class=&quot;bank_list&quot; &gt;</span></span>
<span class="line"><span style="color:#9ECBFF;">            &#39;&#39;&#39;</span></span>
<span class="line"><span style="color:#E1E4E8;">        body </span><span style="color:#F97583;">=</span><span style="color:#79B8FF;"> self</span><span style="color:#E1E4E8;">.renderList(</span><span style="color:#79B8FF;">self</span><span style="color:#E1E4E8;">.bankList)</span></span>
<span class="line"><span style="color:#E1E4E8;">        foot </span><span style="color:#F97583;">=</span><span style="color:#9ECBFF;"> &#39;&#39;&#39;</span></span>
<span class="line"><span style="color:#9ECBFF;">                &lt;/ul&gt;</span></span>
<span class="line"><span style="color:#9ECBFF;">                &lt;script&gt;</span></span>
<span class="line"><span style="color:#9ECBFF;">                $(function(){</span></span>
<span class="line"><span style="color:#9ECBFF;">                    $(&#39;.bank_list .bank_label&#39;).hover(function(){</span></span>
<span class="line"><span style="color:#9ECBFF;">                        $(this).addClass(&#39;hover&#39;);</span></span>
<span class="line"><span style="color:#9ECBFF;">                    },function(){</span></span>
<span class="line"><span style="color:#9ECBFF;">                        $(this).removeClass(&#39;hover&#39;);</span></span>
<span class="line"><span style="color:#9ECBFF;">                    })</span></span>
<span class="line"><span style="color:#9ECBFF;">                    $(&#39;input[type=&quot;radio&quot;]&#39;).change(function(){</span></span>
<span class="line"><span style="color:#9ECBFF;">                        var $id = $(this).attr(&#39;id&#39;),$name = $(this).attr(&#39;name&#39;);</span></span>
<span class="line"><span style="color:#9ECBFF;">                        $(&#39;label[for=&quot;&#39;+ $id +&#39;&quot;]&#39;).addClass(&quot;checked&quot;).parents(&#39;li&#39;).siblings().find(&#39;label&#39;).removeClass(&#39;checked&#39;);</span></span>
<span class="line"><span style="color:#9ECBFF;">                    })</span></span>
<span class="line"><span style="color:#9ECBFF;">                })</span></span>
<span class="line"><span style="color:#9ECBFF;">                &lt;/script&gt;    </span></span>
<span class="line"><span style="color:#9ECBFF;">            &lt;/body&gt;</span></span>
<span class="line"><span style="color:#9ECBFF;">            &lt;/html&gt;</span></span>
<span class="line"><span style="color:#9ECBFF;">            &#39;&#39;&#39;</span></span>
<span class="line"><span style="color:#E1E4E8;"> </span></span>
<span class="line"><span style="color:#E1E4E8;">        f</span><span style="color:#F97583;">=</span><span style="color:#79B8FF;">open</span><span style="color:#E1E4E8;">(os.path.join(</span><span style="color:#79B8FF;">self</span><span style="color:#E1E4E8;">.templatePath,</span><span style="color:#79B8FF;">self</span><span style="color:#E1E4E8;">.fileName) ,</span><span style="color:#9ECBFF;">&quot;w&quot;</span><span style="color:#E1E4E8;">)</span></span>
<span class="line"><span style="color:#E1E4E8;">        f.write(head)</span></span>
<span class="line"><span style="color:#E1E4E8;">        f.write(body)</span></span>
<span class="line"><span style="color:#E1E4E8;">        f.write(foot)</span></span>
<span class="line"><span style="color:#E1E4E8;">        f.close()</span></span>
<span class="line"><span style="color:#E1E4E8;"> </span></span>
<span class="line"><span style="color:#E1E4E8;">        log(</span><span style="color:#9ECBFF;">&quot;complate rendering html...&quot;</span><span style="color:#E1E4E8;">)</span></span>
<span class="line"><span style="color:#E1E4E8;">        log(</span><span style="color:#9ECBFF;">&quot;press any key to exit...&quot;</span><span style="color:#E1E4E8;">, </span><span style="color:#79B8FF;">True</span><span style="color:#E1E4E8;">)</span></span>
<span class="line"><span style="color:#E1E4E8;"> </span></span>
<span class="line"><span style="color:#E1E4E8;"> </span></span>
<span class="line"><span style="color:#E1E4E8;"> </span></span>
<span class="line"><span style="color:#818e99;">###############################################################</span></span>
<span class="line"><span style="color:#E1E4E8;"> </span></span>
<span class="line"><span style="color:#E1E4E8;"> </span></span>
<span class="line"><span style="color:#F97583;">def</span><span style="color:#B392F0;"> main</span><span style="color:#E1E4E8;">():</span></span>
<span class="line"><span style="color:#F97583;">    try</span><span style="color:#E1E4E8;">:</span></span>
<span class="line"><span style="color:#E1E4E8;">       BuildBank()</span></span>
<span class="line"><span style="color:#F97583;">    except</span><span style="color:#E1E4E8;">:</span></span>
<span class="line"><span style="color:#E1E4E8;">        log(</span><span style="color:#9ECBFF;">&quot;some except error,check your config.ini and your input,please press any key to exit&quot;</span><span style="color:#E1E4E8;">, true)</span></span>
<span class="line"><span style="color:#F97583;">      pass</span></span>
<span class="line"><span style="color:#E1E4E8;"> </span></span>
<span class="line"><span style="color:#F97583;">if</span><span style="color:#79B8FF;"> __name__</span><span style="color:#F97583;"> ==</span><span style="color:#9ECBFF;"> &#39;__main__&#39;</span><span style="color:#E1E4E8;">:</span></span>
<span class="line"><span style="color:#E1E4E8;">    main()</span></span></code></pre></div><p>后续加上PIL动态合成支持。</p><p>附上exe版：</p><p><a href="http://vdisk.weibo.com/s/dGotZ8td0hi7" target="_blank" rel="noreferrer">http://vdisk.weibo.com/s/dGotZ8td0hi7</a></p><p>该版本耦合了“银行”,后续版本支持 “重复列表类型数据”（通用）。</p><p>相关参考：</p><p><a href="https://gist.github.com/gourneau/939252" target="_blank" rel="noreferrer">https://gist.github.com/gourneau/939252</a></p><p><a href="https://github.com/jorgebastida/glue" target="_blank" rel="noreferrer">https://github.com/jorgebastida/glue</a></p><p><a href="http://yostudios.github.io/Spritemapper/" target="_blank" rel="noreferrer">http://yostudios.github.io/Spritemapper/</a></p>`,11)]])}var s=r(a,[[`render`,o]]);export{i as __pageData,s as default};