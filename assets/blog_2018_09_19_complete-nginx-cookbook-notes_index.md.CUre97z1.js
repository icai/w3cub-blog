import{O as e,R as t,k as n,t as r}from"./chunks/framework.CqrOFMGb.js";var i=JSON.parse(`{"title":"Complete NGINX Cookbook notes","description":"","frontmatter":{"layout":"post","title":"Complete NGINX Cookbook notes","date":"2018-09-19 12:51:43 +0800","comments":true,"categories":"nginx","statement":true,"keywords":"nginx, cookbook"},"headers":[],"relativePath":"blog/2018/09/19/complete-nginx-cookbook-notes/index.md","filePath":"_posts/2018-09-19-complete-nginx-cookbook-notes.md"}`),a={name:`blog/2018/09/19/complete-nginx-cookbook-notes/index.md`};function o(r,i,a,o,s,c){return t(),e(`div`,null,[...i[0]||=[n(`<p>Complete NGINX Cookbook 首先这本说是可以免费下载的。</p><p><a href="https://www.nginx.com/resources/library/complete-nginx-cookbook/" target="_blank" rel="noreferrer">https://www.nginx.com/resources/library/complete-nginx-cookbook/</a></p><p>正题</p><p>我们都清楚 O’Reilly Cookbook 类型的书籍的风格，主要行文风格都是提出问题，给出答案并解决问题。</p><p>这本说主要分为三部分讲解：</p><ul><li>Part I: Load Balancing and HTTP Caching（负载平衡和HTTP缓存）</li><li>Part II: Security and Access （安全和访问）</li><li>Part III: Deployment and Operations （部署和运营）</li></ul><p>最常用到的当然是第一章，负载均衡；十一章，访问控制，如何设置跨域；十三章，https配置等。<br> 相对于开发者而言，我们更多的只需要了解第一部分。第三部分对于开发者没有什么必要，所以就没有记录，有需要的可以自行阅读。</p><ul><li>第一部分：</li></ul><h2 id="第一章-high-performance-load-balancing-高性能负载均衡" tabindex="-1">第一章 High-Performance Load Balancing （高性能负载均衡） <a class="header-anchor" href="#第一章-high-performance-load-balancing-高性能负载均衡" aria-label="Permalink to “第一章 High-Performance Load Balancing （高性能负载均衡）”">​</a></h2><p>1.1 HTTP Load Balancing（http负载均衡）</p><div class="language-"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang"></span><pre class="shiki github-dark" style="background-color:#24292e;color:#e1e4e8;" tabindex="0" dir="ltr"><code><span class="line"><span>upstream backend {</span></span>
<span class="line"><span>    server 10.10.12.45:80 weight=1;</span></span>
<span class="line"><span>    server app.example.com:80 weight=2;</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span>server {</span></span>
<span class="line"><span>    location / {</span></span>
<span class="line"><span>        proxy_pass http://backend;</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span>}</span></span></code></pre></div><p>你把当前请求负载到多个server上，同时server可以指定权重（weight）。</p><p>更多配置可以访问 <a href="https://docs.w3cub.com/nginx/stream/ngx_stream_upstream_module/#upstream" target="_blank" rel="noreferrer">https://docs.w3cub.com/nginx/stream/ngx_stream_upstream_module/#upstream</a></p><p>1.2 TCP Load Balancing （TCP负载均衡）</p><div class="language-"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang"></span><pre class="shiki github-dark" style="background-color:#24292e;color:#e1e4e8;" tabindex="0" dir="ltr"><code><span class="line"><span>stream {</span></span>
<span class="line"><span>    upstream mysql_read {</span></span>
<span class="line"><span>        server read1.example.com:3306 weight=5;</span></span>
<span class="line"><span>        server read2.example.com:3306;</span></span>
<span class="line"><span>        server 10.10.12.34:3306 backup;</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span>    server {</span></span>
<span class="line"><span>        listen 3306;</span></span>
<span class="line"><span>        proxy_pass mysql_read;</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span>}</span></span></code></pre></div><p>1.3 Load-Balancing Methods （负载均衡方法）</p><p>The following load-balancing methods are available for upstream HTTP, TCP, and UDP pools:</p><p>五种方法（指令名称）：</p><p>Round robin （ weight=x）<br> Least connections （least_conn）<br> Least time （least_time）<br> Generic hash （hash）<br> IP hash （ip_hash）</p><p>阅读： <a href="https://docs.w3cub.com/nginx/stream/ngx_stream_upstream_module/" target="_blank" rel="noreferrer">https://docs.w3cub.com/nginx/stream/ngx_stream_upstream_module/</a></p><p>1.4 Connection Limiting （连接数限制）</p><div class="language-"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang"></span><pre class="shiki github-dark" style="background-color:#24292e;color:#e1e4e8;" tabindex="0" dir="ltr"><code><span class="line"><span>upstream backend {</span></span>
<span class="line"><span>    zone backends 64k;</span></span>
<span class="line"><span>    queue 750 timeout=30s;</span></span>
<span class="line"><span>    server webserver1.example.com max_conns=25;</span></span>
<span class="line"><span>    server webserver2.example.com max_conns=15;</span></span>
<span class="line"><span>}</span></span></code></pre></div><h2 id="第二章-intelligent-session-persistence-智能会话持久性" tabindex="-1">第二章 Intelligent Session Persistence （智能会话持久性） <a class="header-anchor" href="#第二章-intelligent-session-persistence-智能会话持久性" aria-label="Permalink to “第二章 Intelligent Session Persistence  （智能会话持久性）”">​</a></h2><p>2.1 Sticky Cookie （粘性Cookie）</p><p>You need to bind a downstream client to an upstream server</p><p>sticky cookie 指令</p><div class="language-"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang"></span><pre class="shiki github-dark" style="background-color:#24292e;color:#e1e4e8;" tabindex="0" dir="ltr"><code><span class="line"><span>upstream backend {</span></span>
<span class="line"><span>    server backend1.example.com;</span></span>
<span class="line"><span>    server backend2.example.com;</span></span>
<span class="line"><span>    sticky cookie</span></span>
<span class="line"><span>           affinity</span></span>
<span class="line"><span>           expires=1h</span></span>
<span class="line"><span>           domain=.example.com</span></span>
<span class="line"><span>           httponly</span></span>
<span class="line"><span>           secure</span></span>
<span class="line"><span>           path=/;</span></span>
<span class="line"><span>}</span></span></code></pre></div><p>2.2 Sticky Learn</p><p>You need to bind a downstream client to an upstream server by using an existing cookie.</p><p>sticky learn 指令</p><div class="language-"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang"></span><pre class="shiki github-dark" style="background-color:#24292e;color:#e1e4e8;" tabindex="0" dir="ltr"><code><span class="line"><span>upstream backend {</span></span>
<span class="line"><span>    server backend1.example.com:8080;</span></span>
<span class="line"><span>    server backend2.example.com:8081;</span></span>
<span class="line"><span>    sticky learn</span></span>
<span class="line"><span>            create=$upstream_cookie_cookiename</span></span>
<span class="line"><span>            lookup=$cookie_cookiename</span></span>
<span class="line"><span>            zone=client_sessions:2m;</span></span>
<span class="line"><span>}</span></span></code></pre></div><p>2.3 Sticky Routing</p><p>提供一个映射修正处理</p><div class="language-"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang"></span><pre class="shiki github-dark" style="background-color:#24292e;color:#e1e4e8;" tabindex="0" dir="ltr"><code><span class="line"><span>map $cookie_jsessionid $route_cookie {</span></span>
<span class="line"><span>    ~.+\\.(?P&lt;route&gt;\\w+)$ $route;</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span>map $request_uri $route_uri {</span></span>
<span class="line"><span>    ~jsessionid=.+\\.(?P&lt;route&gt;\\w+)$ $route;</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span>upstream backend {</span></span>
<span class="line"><span>    server backend1.example.com route=a;</span></span>
<span class="line"><span>    server backend2.example.com route=b;</span></span>
<span class="line"><span>    sticky route $route_cookie $route_uri;</span></span>
<span class="line"><span>}</span></span></code></pre></div><p>2.4 Connection Draining</p><p>You need to gracefully remove servers for maintenance or other reasons while still serving sessions.</p><div class="language-"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang"></span><pre class="shiki github-dark" style="background-color:#24292e;color:#e1e4e8;" tabindex="0" dir="ltr"><code><span class="line"><span>curl &#39;http://localhost/upstream_conf?upstream=backend&amp;id=1&amp;drain=1&#39;</span></span></code></pre></div><h2 id="第五章-massively-scalable-content-caching-大规模可扩展的内容缓存" tabindex="-1">第五章 Massively Scalable Content Caching （大规模可扩展的内容缓存） <a class="header-anchor" href="#第五章-massively-scalable-content-caching-大规模可扩展的内容缓存" aria-label="Permalink to “第五章 Massively Scalable Content Caching （大规模可扩展的内容缓存）”">​</a></h2><p>5.1 Caching Zones （缓存区）</p><p>You need to cache content and need to define where the cache is stored.</p><p>Use the proxy_cache_path directive to define shared memory cache<br> zones and a location for the content:</p><div class="language-"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang"></span><pre class="shiki github-dark" style="background-color:#24292e;color:#e1e4e8;" tabindex="0" dir="ltr"><code><span class="line"><span>proxy_cache_path /var/nginx/cache</span></span>
<span class="line"><span>                keys_zone=CACHE:60m</span></span>
<span class="line"><span>                levels=1:2</span></span>
<span class="line"><span>                inactive=3h</span></span>
<span class="line"><span>                max_size=20g;</span></span>
<span class="line"><span>proxy_cache CACHE;</span></span></code></pre></div><p>5.2 Caching Hash Keys</p><p>You need to control how your content is cached and looked up.</p><p>Use the proxy_cache_key directive, along with variables to define<br> what constitutes a cache hit or miss:</p><div class="language-"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang"></span><pre class="shiki github-dark" style="background-color:#24292e;color:#e1e4e8;" tabindex="0" dir="ltr"><code><span class="line"><span>proxy_cache_key &quot;$host$request_uri $cookie_user&quot;;</span></span></code></pre></div><p>5.3 Cache Bypass</p><p>Use the proxy_cache_bypass directive with a nonempty or nonzero<br> value. One way to do this is by setting a variable within location<br> blocks that you do not want cached to equal 1:</p><div class="language-"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang"></span><pre class="shiki github-dark" style="background-color:#24292e;color:#e1e4e8;" tabindex="0" dir="ltr"><code><span class="line"><span>proxy_cache_bypass $http_cache_bypass;</span></span></code></pre></div><p>The configuration tells NGINX to bypass the cache if the HTTP<br> request header named cache_bypass is set to any value that is not 0.</p><p>5.4 Cache Performance (性能)</p><div class="language-"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang"></span><pre class="shiki github-dark" style="background-color:#24292e;color:#e1e4e8;" tabindex="0" dir="ltr"><code><span class="line"><span>location ~* \\.(css|js)$ {</span></span>
<span class="line"><span>  expires 1y;</span></span>
<span class="line"><span>  add_header Cache-Control &quot;public&quot;;</span></span>
<span class="line"><span>}</span></span></code></pre></div><p>5.5 Purging （）</p><div class="language-"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang"></span><pre class="shiki github-dark" style="background-color:#24292e;color:#e1e4e8;" tabindex="0" dir="ltr"><code><span class="line"><span>map $request_method $purge_method {</span></span>
<span class="line"><span>    PURGE 1;</span></span>
<span class="line"><span>    default 0;</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span>server {</span></span>
<span class="line"><span>    ...</span></span>
<span class="line"><span>    location / {</span></span>
<span class="line"><span>        ...</span></span>
<span class="line"><span>        proxy_cache_purge $purge_method;</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span>}</span></span></code></pre></div><hr><p>Part II: Security and Access（安全和访问）</p><h2 id="第十一章-controlling-access" tabindex="-1">第十一章 Controlling Access <a class="header-anchor" href="#第十一章-controlling-access" aria-label="Permalink to “第十一章 Controlling Access”">​</a></h2><p>11.1 Access Based on IP Address</p><p>根据客户端IP设定访问权限</p><div class="language-"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang"></span><pre class="shiki github-dark" style="background-color:#24292e;color:#e1e4e8;" tabindex="0" dir="ltr"><code><span class="line"><span>location /admin/ {</span></span>
<span class="line"><span>    deny 10.0.0.1;</span></span>
<span class="line"><span>    allow 10.0.0.0/20;</span></span>
<span class="line"><span>    allow 2001:0db8::/32;</span></span>
<span class="line"><span>    deny all;</span></span>
<span class="line"><span>}</span></span></code></pre></div><p>11.2 Allowing Cross-Origin Resource Sharing</p><p>跨域资源共享, 这里的OPTIONS 处理可以参考</p><div class="language-"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang"></span><pre class="shiki github-dark" style="background-color:#24292e;color:#e1e4e8;" tabindex="0" dir="ltr"><code><span class="line"><span>map $request_method $cors_method {</span></span>
<span class="line"><span>    OPTIONS 11;</span></span>
<span class="line"><span>    GET 1;</span></span>
<span class="line"><span>    POST 1;</span></span>
<span class="line"><span>    default 0;</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span>server {</span></span>
<span class="line"><span>    ...</span></span>
<span class="line"><span>    location / {</span></span>
<span class="line"><span>        if ($cors_method ~ &#39;1&#39;) {</span></span>
<span class="line"><span>            add_header &#39;Access-Control-Allow-Methods&#39; </span></span>
<span class="line"><span>            &#39;GET,POST,OPTIONS&#39;;</span></span>
<span class="line"><span>            add_header &#39;Access-Control-Allow-Origin&#39;</span></span>
<span class="line"><span>            &#39;*.example.com&#39;;</span></span>
<span class="line"><span>            add_header &#39;Access-Control-Allow-Headers&#39;</span></span>
<span class="line"><span>            &#39;DNT,</span></span>
<span class="line"><span>            Keep-Alive,</span></span>
<span class="line"><span>            User-Agent,</span></span>
<span class="line"><span>            If-Modified-Since,</span></span>
<span class="line"><span>            Cache-Control,</span></span>
<span class="line"><span>            Content-Type&#39;;</span></span>
<span class="line"><span>        }</span></span>
<span class="line"><span>        if ($cors_method = &#39;11&#39;) {</span></span>
<span class="line"><span>            add_header &#39;Access-Control-Max-Age&#39; 1728000;</span></span>
<span class="line"><span>            add_header &#39;Content-Type&#39; &#39;text/plain; charset=UTF-8&#39;;</span></span>
<span class="line"><span>            add_header &#39;Content-Length&#39; 0;</span></span>
<span class="line"><span>            return 204;</span></span>
<span class="line"><span>        }</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span>}</span></span></code></pre></div><h2 id="第十二章-limiting-use-限制使用" tabindex="-1">第十二章 Limiting Use （限制使用） <a class="header-anchor" href="#第十二章-limiting-use-限制使用" aria-label="Permalink to “第十二章 Limiting Use （限制使用）”">​</a></h2><p>12.1 Limiting Connections<br> 限制连接数</p><p>You need to limit the number of connections based on a <code>predefined key</code>, such as the client’s IP address.</p><p>limit_conn 指令</p><div class="language-"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang"></span><pre class="shiki github-dark" style="background-color:#24292e;color:#e1e4e8;" tabindex="0" dir="ltr"><code><span class="line"><span>http {</span></span>
<span class="line"><span>    limit_conn_zone $binary_remote_addr zone=limitbyaddr:10m;</span></span>
<span class="line"><span>    limit_conn_status 429;</span></span>
<span class="line"><span>    ...</span></span>
<span class="line"><span>    server {</span></span>
<span class="line"><span>        ...</span></span>
<span class="line"><span>        limit_conn limitbyaddr 40;</span></span>
<span class="line"><span>        ...</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span>}</span></span></code></pre></div><p>This configuration creates a shared memory zone named limit<br> byaddr. The predefined key used is the client’s IP address in binary<br> form. The size of the shared memory zone is set to 10 mega‐<br> bytes. The limit_conn directive takes two parameters: a<br> limit_conn_zone name, and the number of connections allowed.<br> The limit_conn_status sets the response when the connections are<br> limited to a status of 429, indicating too many<br> requests. The limit_conn and limit_conn_status directives are<br> valid in the HTTP, server, and location context.</p><p>12.2 Limiting Rate</p><p>频率</p><div class="language-"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang"></span><pre class="shiki github-dark" style="background-color:#24292e;color:#e1e4e8;" tabindex="0" dir="ltr"><code><span class="line"><span>http {</span></span>
<span class="line"><span>    limit_req_zone $binary_remote_addr</span></span>
<span class="line"><span>        zone=limitbyaddr:10m rate=1r/s;</span></span>
<span class="line"><span>    limit_req_status 429;</span></span>
<span class="line"><span>    ...</span></span>
<span class="line"><span>    server {</span></span>
<span class="line"><span>        ...</span></span>
<span class="line"><span>        limit_req zone=limitbyaddr burst=10 nodelay;</span></span>
<span class="line"><span>        ...</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span>}</span></span></code></pre></div><p>12.3 Limiting Bandwidth</p><p>带宽限制， 自动降速</p><div class="language-"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang"></span><pre class="shiki github-dark" style="background-color:#24292e;color:#e1e4e8;" tabindex="0" dir="ltr"><code><span class="line"><span>location /download/ {</span></span>
<span class="line"><span>    limit_rate_after 10m;</span></span>
<span class="line"><span>    limit_rate 1m;</span></span>
<span class="line"><span>}</span></span></code></pre></div><h2 id="第十三章-encrypting" tabindex="-1">第十三章 Encrypting <a class="header-anchor" href="#第十三章-encrypting" aria-label="Permalink to “第十三章 Encrypting”">​</a></h2><p>13.1 Client-Side Encryption</p><p>You need to encrypt traffic between your NGINX server and the client.</p><p>加密传输，SSL modules such as the <code>ngx_http_ssl_module</code> or <code>ngx_stream_ssl_module</code></p><div class="language-"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang"></span><pre class="shiki github-dark" style="background-color:#24292e;color:#e1e4e8;" tabindex="0" dir="ltr"><code><span class="line"><span>http { # All directives used below are also valid in stream</span></span>
<span class="line"><span>    server {</span></span>
<span class="line"><span>        listen 8433 ssl;</span></span>
<span class="line"><span>        ssl_protocols TLSv1.2;</span></span>
<span class="line"><span>        ssl_ciphers HIGH:!aNULL:!MD5;</span></span>
<span class="line"><span>        ssl_certificate /usr/local/nginx/conf/cert.pem;</span></span>
<span class="line"><span>        ssl_certificate_key /usr/local/nginx/conf/cert.key;</span></span>
<span class="line"><span>        ssl_session_cache shared:SSL:10m;</span></span>
<span class="line"><span>        ssl_session_timeout 10m;</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span>}</span></span></code></pre></div><p>更新阅读<br><a href="https://docs.w3cub.com/nginx/http/ngx_http_ssl_module/#example" target="_blank" rel="noreferrer">https://docs.w3cub.com/nginx/http/ngx_http_ssl_module/#example</a><br><a href="https://docs.w3cub.com/nginx/stream/ngx_stream_ssl_module/#example" target="_blank" rel="noreferrer">https://docs.w3cub.com/nginx/stream/ngx_stream_ssl_module/#example</a></p><p>13.2 Upstream Encryption</p><p>You need to encrypt traffic between NGINX and the upstream service<br> and set specific negotiation rules for compliance regulations<br> or if the upstream is outside of your secured network.</p><div class="language-"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang"></span><pre class="shiki github-dark" style="background-color:#24292e;color:#e1e4e8;" tabindex="0" dir="ltr"><code><span class="line"><span>location / {</span></span>
<span class="line"><span>    proxy_pass https://upstream.example.com;</span></span>
<span class="line"><span>    proxy_ssl_verify on;</span></span>
<span class="line"><span>    proxy_ssl_verify_depth 2;</span></span>
<span class="line"><span>    proxy_ssl_protocols TLSv1.2;</span></span>
<span class="line"><span>}</span></span></code></pre></div><h2 id="第十四章-http-basic-authentication" tabindex="-1">第十四章 HTTP Basic Authentication <a class="header-anchor" href="#第十四章-http-basic-authentication" aria-label="Permalink to “第十四章 HTTP Basic Authentication”">​</a></h2><p>分为两个步骤，创建密码文件， 设定nginx 配置</p><p>14.1 Creating a User File</p><p>文件格式</p><div class="language-"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang"></span><pre class="shiki github-dark" style="background-color:#24292e;color:#e1e4e8;" tabindex="0" dir="ltr"><code><span class="line"><span># comment</span></span>
<span class="line"><span>name1:password1</span></span>
<span class="line"><span>name2:password2:comment</span></span>
<span class="line"><span>name3:password3</span></span></code></pre></div><p>或者通过以下命令（先安装openssl）</p><div class="language-"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang"></span><pre class="shiki github-dark" style="background-color:#24292e;color:#e1e4e8;" tabindex="0" dir="ltr"><code><span class="line"><span>openssl passwd MyPassword1234</span></span></code></pre></div><p>14.2 Using Basic Authentication</p><div class="language-"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang"></span><pre class="shiki github-dark" style="background-color:#24292e;color:#e1e4e8;" tabindex="0" dir="ltr"><code><span class="line"><span>location / {</span></span>
<span class="line"><span>    auth_basic &quot;Private site&quot;;</span></span>
<span class="line"><span>    auth_basic_user_file conf.d/passwd;</span></span>
<span class="line"><span>}</span></span></code></pre></div><h2 id="第十五章-http-authentication-subrequests" tabindex="-1">第十五章 HTTP Authentication Subrequests <a class="header-anchor" href="#第十五章-http-authentication-subrequests" aria-label="Permalink to “第十五章 HTTP Authentication Subrequests”">​</a></h2><p>15.1 Authentication Subrequests</p><p>Use the http_auth_request_module to make a request to the<br> authentication service to verify identity before serving the request:</p><div class="language-"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang"></span><pre class="shiki github-dark" style="background-color:#24292e;color:#e1e4e8;" tabindex="0" dir="ltr"><code><span class="line"><span>location /private/ {</span></span>
<span class="line"><span>    auth_request /auth;</span></span>
<span class="line"><span>    auth_request_set $auth_status $upstream_status;</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span>location = /auth {</span></span>
<span class="line"><span>    internal;</span></span>
<span class="line"><span>    proxy_pass http://auth-server;</span></span>
<span class="line"><span>    proxy_pass_request_body off;</span></span>
<span class="line"><span>    proxy_set_header Content-Length &quot;&quot;;</span></span>
<span class="line"><span>    proxy_set_header X-Original-URI $request_uri;</span></span>
<span class="line"><span>}</span></span></code></pre></div><h2 id="第十六章-secure-links" tabindex="-1">第十六章 Secure Links <a class="header-anchor" href="#第十六章-secure-links" aria-label="Permalink to “第十六章  Secure Links”">​</a></h2><p>16.1 Securing a Location</p><p>Use the secure link module and the secure_link_secret directive<br> to restrict access to resources to users who have a secure link:</p><div class="language-"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang"></span><pre class="shiki github-dark" style="background-color:#24292e;color:#e1e4e8;" tabindex="0" dir="ltr"><code><span class="line"><span>location /resources {</span></span>
<span class="line"><span>    secure_link_secret mySecret;</span></span>
<span class="line"><span>    if ($secure_link = &quot;&quot;) { return 403; }</span></span>
<span class="line"><span>    rewrite ^ /secured/$secure_link;</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span>location /secured/ {</span></span>
<span class="line"><span>    internal;</span></span>
<span class="line"><span>    root /var/www;</span></span>
<span class="line"><span>}</span></span></code></pre></div><p>16.2 Generating a Secure Link with a Secret (生成一个安全链接)</p><p>You need to generate a secure link from <code>your application</code> using a<br> secret.</p><p>The <code>secure link module</code> in NGINX accepts the hex digest of an <code>md5</code><br> hashed string, where the string is a concatenation of the URI path<br> and the secret.</p><div class="language-"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang"></span><pre class="shiki github-dark" style="background-color:#24292e;color:#e1e4e8;" tabindex="0" dir="ltr"><code><span class="line"><span>echo -n &#39;index.htmlmySecret&#39; | openssl md5 -hex</span></span>
<span class="line"><span></span></span>
<span class="line"><span>(stdin)= a53bee08a4bf0bbea978ddf736363a12</span></span></code></pre></div><p>Python示例</p><div class="language-py"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang">py</span><pre class="shiki github-dark" style="background-color:#24292e;color:#e1e4e8;" tabindex="0" dir="ltr"><code><span class="line"><span style="color:#F97583;">import</span><span style="color:#E1E4E8;"> hashlib</span></span>
<span class="line"><span style="color:#E1E4E8;">hashlib.md5.(</span><span style="color:#F97583;">b</span><span style="color:#9ECBFF;">&#39;index.htmlmySecret&#39;</span><span style="color:#E1E4E8;">).hexdigest()</span></span>
<span class="line"></span>
<span class="line"><span style="color:#9ECBFF;">&#39;a53bee08a4bf0bbea978ddf736363a12</span></span></code></pre></div><p>Now that we have this hash digest, we can use it in a URL. Our<br> example will be for www.example.com making a request for the<br> file <code>/var/www/secured/index.html</code> through our /resources location.<br> Our full URL will be the following:</p><div class="language-"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang"></span><pre class="shiki github-dark" style="background-color:#24292e;color:#e1e4e8;" tabindex="0" dir="ltr"><code><span class="line"><span>www.example.com/resources/a53bee08a4bf0bbea978ddf736363a12/\\</span></span>
<span class="line"><span>index.html</span></span></code></pre></div><p>16.3 Securing a Location with an <code>Expire Date</code></p><div class="language-"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang"></span><pre class="shiki github-dark" style="background-color:#24292e;color:#e1e4e8;" tabindex="0" dir="ltr"><code><span class="line"><span>location /resources {</span></span>
<span class="line"><span>    root /var/www;</span></span>
<span class="line"><span>    secure_link $arg_md5,$arg_expires;</span></span>
<span class="line"><span>    secure_link_md5 &quot;$secure_link_expires$uri$remote_addr</span></span>
<span class="line"><span>    mySecret&quot;;</span></span>
<span class="line"><span>    if ($secure_link = &quot;&quot;) { return 403; }</span></span>
<span class="line"><span>    if ($secure_link = &quot;0&quot;) { return 410; }</span></span>
<span class="line"><span>}</span></span></code></pre></div><p>secure_link directive 有两个参数，第一个参数是保存md5哈希的变量；第二个参数是保存链接的到期时间（Unix epoch time format）</p><p>16.4 Generating an Expiring Link</p><p>创建一个时间戳（Unix epoch time format）</p><div class="language-bash"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang">bash</span><pre class="shiki github-dark" style="background-color:#24292e;color:#e1e4e8;" tabindex="0" dir="ltr"><code><span class="line"><span style="color:#B392F0;">date</span><span style="color:#79B8FF;"> -d</span><span style="color:#9ECBFF;"> &quot;2020-12-31 00:00&quot;</span><span style="color:#9ECBFF;"> +%s</span><span style="color:#79B8FF;"> --utc</span></span>
<span class="line"><span style="color:#818e99;"># 1609372800</span></span></code></pre></div><p>Next you’ll need to concatenate your hash string to match the string<br> configured with the secure_link_md5 directive. In this case, our<br> string to be used will be 1293771600/resources/<br> index.html127.0.0.1 mySecret. The md5 hash is a bit different<br> than just a hex digest. It’s an md5 hash in binary format, base64 enco‐<br> ded, with plus signs (+) translated to hyphens (-), slashes (/) trans‐<br> lated to underscores (_), and equal (=) signs removed. The following<br> is an example on a Unix system:</p><div class="language-bash"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang">bash</span><pre class="shiki github-dark" style="background-color:#24292e;color:#e1e4e8;" tabindex="0" dir="ltr"><code><span class="line"><span style="color:#79B8FF;"> echo</span><span style="color:#79B8FF;"> -n</span><span style="color:#9ECBFF;"> &#39;1609372800/resources/index.html127.0.0.1 mySecret&#39;</span><span style="color:#79B8FF;"> \\</span></span>
<span class="line"><span style="color:#F97583;">|</span><span style="color:#B392F0;"> openssl</span><span style="color:#9ECBFF;"> md5</span><span style="color:#79B8FF;"> -binary</span><span style="color:#79B8FF;"> \\</span></span>
<span class="line"><span style="color:#F97583;">|</span><span style="color:#B392F0;"> openssl</span><span style="color:#9ECBFF;"> base64</span><span style="color:#79B8FF;"> \\</span></span>
<span class="line"><span style="color:#F97583;">|</span><span style="color:#B392F0;"> tr</span><span style="color:#9ECBFF;"> +/</span><span style="color:#79B8FF;"> -_</span><span style="color:#79B8FF;"> \\</span></span>
<span class="line"><span style="color:#F97583;">|</span><span style="color:#B392F0;"> tr</span><span style="color:#79B8FF;"> -d</span><span style="color:#9ECBFF;"> =</span></span>
<span class="line"><span style="color:#818e99;"># TG6ck3OpAttQ1d7jW3JOcw</span></span></code></pre></div><p>Now that we have our hash, we can use it as an argument along with<br> the expire date:</p><p>/resources/index.html?md5=TG6ck3OpAttQ1d7jW3JOcw&amp;expires=1609372800&#39;</p><div class="language-py"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang">py</span><pre class="shiki github-dark" style="background-color:#24292e;color:#e1e4e8;" tabindex="0" dir="ltr"><code><span class="line"></span>
<span class="line"><span style="color:#F97583;">from</span><span style="color:#E1E4E8;"> datetime </span><span style="color:#F97583;">import</span><span style="color:#E1E4E8;"> datetime, timedelta</span></span>
<span class="line"><span style="color:#F97583;">from</span><span style="color:#E1E4E8;"> base64 </span><span style="color:#F97583;">import</span><span style="color:#E1E4E8;"> b64encode</span></span>
<span class="line"><span style="color:#F97583;">import</span><span style="color:#E1E4E8;"> hashlib</span></span>
<span class="line"><span style="color:#818e99;"># Set environment vars</span></span>
<span class="line"><span style="color:#E1E4E8;">resource </span><span style="color:#F97583;">=</span><span style="color:#F97583;"> b</span><span style="color:#9ECBFF;">&#39;/resources/index.html&#39;</span></span>
<span class="line"><span style="color:#E1E4E8;">remote_addr </span><span style="color:#F97583;">=</span><span style="color:#F97583;"> b</span><span style="color:#9ECBFF;">&#39;127.0.0.1&#39;</span></span>
<span class="line"><span style="color:#E1E4E8;">host </span><span style="color:#F97583;">=</span><span style="color:#F97583;"> b</span><span style="color:#9ECBFF;">&#39;www.example.com&#39;</span></span>
<span class="line"><span style="color:#E1E4E8;">mysecret </span><span style="color:#F97583;">=</span><span style="color:#F97583;"> b</span><span style="color:#9ECBFF;">&#39;mySecret&#39;</span></span>
<span class="line"><span style="color:#818e99;"># Generate expire timestamp</span></span>
<span class="line"><span style="color:#E1E4E8;">now </span><span style="color:#F97583;">=</span><span style="color:#E1E4E8;"> datetime.utcnow()</span></span>
<span class="line"><span style="color:#E1E4E8;">expire_dt </span><span style="color:#F97583;">=</span><span style="color:#E1E4E8;"> now </span><span style="color:#F97583;">+</span><span style="color:#E1E4E8;"> timedelta(</span><span style="color:#FFAB70;">hours</span><span style="color:#F97583;">=</span><span style="color:#79B8FF;">1</span><span style="color:#E1E4E8;">)</span></span>
<span class="line"><span style="color:#E1E4E8;">expire_epoch </span><span style="color:#F97583;">=</span><span style="color:#79B8FF;"> str</span><span style="color:#E1E4E8;">.encode(expire_dt.strftime(</span><span style="color:#9ECBFF;">&#39;</span><span style="color:#79B8FF;">%s</span><span style="color:#9ECBFF;">&#39;</span><span style="color:#E1E4E8;">))</span></span>
<span class="line"><span style="color:#818e99;"># md5 hash the string</span></span>
<span class="line"><span style="color:#E1E4E8;">uncoded </span><span style="color:#F97583;">=</span><span style="color:#E1E4E8;"> expire_epoch </span><span style="color:#F97583;">+</span><span style="color:#E1E4E8;"> resource </span><span style="color:#F97583;">+</span><span style="color:#E1E4E8;"> remote_addr </span><span style="color:#F97583;">+</span><span style="color:#E1E4E8;"> mysecret</span></span>
<span class="line"><span style="color:#E1E4E8;">md5hashed </span><span style="color:#F97583;">=</span><span style="color:#E1E4E8;"> hashlib.md5(uncoded).digest()</span></span>
<span class="line"><span style="color:#818e99;"># Base64 encode and transform the string</span></span>
<span class="line"><span style="color:#E1E4E8;">b64 </span><span style="color:#F97583;">=</span><span style="color:#E1E4E8;"> b64encode(md5hashed)</span></span>
<span class="line"><span style="color:#E1E4E8;">unpadded_b64url </span><span style="color:#F97583;">=</span><span style="color:#E1E4E8;"> b64.replace(</span><span style="color:#F97583;">b</span><span style="color:#9ECBFF;">&#39;+&#39;</span><span style="color:#E1E4E8;">, </span><span style="color:#F97583;">b</span><span style="color:#9ECBFF;">&#39;-&#39;</span><span style="color:#E1E4E8;">)\\</span></span>
<span class="line"><span style="color:#E1E4E8;">    .replace(</span><span style="color:#F97583;">b</span><span style="color:#9ECBFF;">&#39;/&#39;</span><span style="color:#E1E4E8;">, </span><span style="color:#F97583;">b</span><span style="color:#9ECBFF;">&#39;_&#39;</span><span style="color:#E1E4E8;">)\\</span></span>
<span class="line"><span style="color:#E1E4E8;">    .replace(</span><span style="color:#F97583;">b</span><span style="color:#9ECBFF;">&#39;=&#39;</span><span style="color:#E1E4E8;">, </span><span style="color:#F97583;">b</span><span style="color:#9ECBFF;">&#39;&#39;</span><span style="color:#E1E4E8;">)</span></span>
<span class="line"><span style="color:#818e99;"># Format and generate the link</span></span>
<span class="line"><span style="color:#E1E4E8;">linkformat </span><span style="color:#F97583;">=</span><span style="color:#9ECBFF;"> &quot;</span><span style="color:#79B8FF;">{}{}</span><span style="color:#9ECBFF;">?md5=</span><span style="color:#79B8FF;">{}</span><span style="color:#9ECBFF;">?expires=</span><span style="color:#79B8FF;">{}</span><span style="color:#9ECBFF;">&quot;</span></span>
<span class="line"><span style="color:#E1E4E8;">securelink </span><span style="color:#F97583;">=</span><span style="color:#E1E4E8;"> linkformat.format(</span></span>
<span class="line"><span style="color:#E1E4E8;">    host.decode(),</span></span>
<span class="line"><span style="color:#E1E4E8;">    resource.decode(),</span></span>
<span class="line"><span style="color:#E1E4E8;">    unpadded_b64url.decode(),</span></span>
<span class="line"><span style="color:#E1E4E8;">    expire_epoch.decode()</span></span>
<span class="line"><span style="color:#E1E4E8;">)</span></span>
<span class="line"><span style="color:#79B8FF;">print</span><span style="color:#E1E4E8;">(securelink)</span></span></code></pre></div><h2 id="第二十章-practical-security-tips" tabindex="-1">第二十章 Practical Security Tips <a class="header-anchor" href="#第二十章-practical-security-tips" aria-label="Permalink to “第二十章 Practical Security Tips”">​</a></h2><p>20.1 HTTPS Redirects</p><p><code>Use a rewrite to send all HTTP traffic to HTTPS:</code></p><div class="language-"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang"></span><pre class="shiki github-dark" style="background-color:#24292e;color:#e1e4e8;" tabindex="0" dir="ltr"><code><span class="line"><span>server {</span></span>
<span class="line"><span>    listen 80 default_server;</span></span>
<span class="line"><span>    listen [::]:80 default_server;</span></span>
<span class="line"><span>    server_name _;</span></span>
<span class="line"><span>    return 301 https://$host$request_uri;</span></span>
<span class="line"><span>}</span></span></code></pre></div><p>20.2 Redirecting to HTTPS Where SSL/TLS Is Terminated Before NGINX</p><div class="language-"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang"></span><pre class="shiki github-dark" style="background-color:#24292e;color:#e1e4e8;" tabindex="0" dir="ltr"><code><span class="line"><span>server {</span></span>
<span class="line"><span>    listen 80 default_server;</span></span>
<span class="line"><span>    listen [::]:80 default_server;</span></span>
<span class="line"><span>    server_name _;</span></span>
<span class="line"><span>    if ($http_x_forwarded_proto = &#39;http&#39;) {</span></span>
<span class="line"><span>        return 301 https://$host$request_uri;</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span>}</span></span></code></pre></div><p>This configuration is very much like HTTPS redirects. However, in<br> this configuration we’re only redirecting <code>if the header X-Forwarded-Proto</code> is equal to HTTP.</p><p>20.3 HTTP Strict Transport Security</p><p>You need to instruct browsers to <code>never</code> send requests over HTTP</p><p>Use the HTTP Strict Transport Security (HSTS) enhancement by<br> setting the Strict-Transport-Security header:</p><div class="language-"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang"></span><pre class="shiki github-dark" style="background-color:#24292e;color:#e1e4e8;" tabindex="0" dir="ltr"><code><span class="line"><span>add_header Strict-Transport-Security max-age=31536000;</span></span></code></pre></div><p>This configuration sets the Strict-Transport-Security header to a<br> max age of a year. This will instruct the browser to always do an<br> internal redirect when HTTP requests are attempted to this domain,<br> so that <code>all requests will be made over HTTPS</code>.</p><p>20.4 Satisfying Any Number of Security Methods</p><p>Use the satisfy directive</p><div class="language-"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang"></span><pre class="shiki github-dark" style="background-color:#24292e;color:#e1e4e8;" tabindex="0" dir="ltr"><code><span class="line"><span>location / {</span></span>
<span class="line"><span>    satisfy any;</span></span>
<span class="line"><span>    allow 192.168.1.0/24;</span></span>
<span class="line"><span>    deny all;</span></span>
<span class="line"><span>    auth_basic &quot;closed site&quot;;</span></span>
<span class="line"><span>    auth_basic_user_file conf/htpasswd;</span></span>
<span class="line"><span>}</span></span></code></pre></div><p>本文： <a href="https://github.com/icai/nginxcooking" target="_blank" rel="noreferrer">https://github.com/icai/nginxcooking</a></p><p>-EOF-</p>`,137)]])}var s=r(a,[[`render`,o]]);export{i as __pageData,s as default};