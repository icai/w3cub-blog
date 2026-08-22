import{_ as n,a,b as r,G as s,e,j as t}from"./chunks/framework.DHkpI1xS.js";const c=JSON.parse('{"title":"start your shell tour from a question","description":"","frontmatter":{"layout":"post","title":"start your shell tour from a question","date":"2016-05-28 16:09:21 +0800","comments":true,"statement":true,"categories":"shell","tags":["shell","ubuntu","linux"],"keywords":"shell,rename, bash, ubuntu,linux"},"headers":[],"relativePath":"blog/2016/05/28/start-your-shell-tour-from-a-question/index.md","filePath":"_posts/2016-05-28-start-your-shell-tour-from-a-question.md"}'),l={name:"blog/2016/05/28/start-your-shell-tour-from-a-question/index.md"};function i(p,o,u,h,d,m){return a(),r("div",null,[...o[0]||(o[0]=[s(`<p>Learn bash shell, by interest or needed. what is your reason to learn the shell? I think the best reason is that what you need is what you learn.</p><p>A few days ago, I rewrite the project css to sass, so I need to rename the css. So I brought out a question, how to &quot;Rename multiple files shell&quot;? To people, solving problems with search engine is the method of least time. I am no exception, I encountered the same problem, and find out the answer in stackoverflow <a href="https://stackoverflow.com/questions/6911301/rename-multiple-files-shell" target="_blank" rel="noreferrer">https://stackoverflow.com/questions/6911301/rename-multiple-files-shell</a>.</p><pre><code>for file in linux_*.mp4 ; do mv &quot;$file&quot; &quot;\${file#linux_}&quot; ; done
</code></pre><p>But this isnot for my question, so I need to modify this shell ,in order to suit for my situation. I also I found this solution in the comments on the question<a href="http://pubs.opengroup.org/onlinepubs/9699919799/" target="_blank" rel="noreferrer">http://pubs.opengroup.org/onlinepubs/9699919799/</a>.And you may want to know about the <a href="https://en.wikipedia.org/wiki/POSIX" target="_blank" rel="noreferrer">POSIX</a>.</p><p>After check the POSIX wiki, you know that. The Portable Operating System Interface (POSIX) is a family of standards specified by the IEEE Computer Society for maintaining compatibility between operating systems. POSIX defines the application programming interface (API), along with command line shells and utility interfaces, for software compatibility with variants of Unix and other operating systems.</p><p>But now, we should focus on solving my question. I review the stackoverflow question and the best answer.</p><p><strong>Q</strong>: I have multiple files in a directory, example: <code>linux_file1.mp4</code>, <code>linux_file2.mp4</code> and so on. How do I move these files, using shell, so that the names are <code>file1.mp4</code>, <code>file2.mp4</code> and so on. I have about 30 files that I want to move to the new name.</p><p><strong>A</strong>: <code>for file in linux_*.mp4 ; do mv &quot;$file&quot; &quot;\${file#linux_}&quot; ; done</code></p><p>So I guess <code>\${file#linux_}</code> is remove <code>linux_</code> from the filename. As my guess, i am right, you can have a look at the <a href="http://pubs.opengroup.org/onlinepubs/9699919799/utilities/V3_chap02.html#tag_18_06_02" target="_blank" rel="noreferrer">documentation</a>. I suggest that you should read the <a href="http://pubs.opengroup.org/onlinepubs/9699919799/utilities/V3_chap02.html" target="_blank" rel="noreferrer">documentation</a> at lest one time. And about the syntax of bash shell you can type the bash help in your terminal.</p><p>~$&gt;help</p><pre><code>GNU bash，版本 4.3.11(1)-release (x86_64-pc-linux-gnu)
这些 shell 命令是内部定义的。请输入 \`help&#39; 以获取一个列表。
输入 \`help 名称&#39; 以得到有关函数\`名称&#39;的更多信息。
使用 \`info bash&#39; 来获得关于 shell 的更多一般性信息。
使用 \`man -k&#39; 或 \`info&#39; 来获取不在列表中的命令的更多信息。

名称旁边的星号(*)表示该命令被禁用。

 job_spec [&amp;]                            history [-c] [-d 偏移量] [n] 或 history &gt;
 (( 表达式 ))                               if 命令; then 命令; [ elif 命令; then 命令; &gt;
 . 文件名 [参数]                              jobs [-lnprs] [任务声明 ...] 或 jobs -x 命&gt;
 :                                       kill [-s 信号声明 | -n 信号编号 | -信号声明] 进程号&gt;
 [ 参数... ]                               let 参数 [参数 ...]
 [[ 表达式 ]]                               local [option] 名称[=值] ...
 alias [-p] [名称[=值] ... ]                logout [n]
 bg [任务声明 ...]                           mapfile [-n 计数] [-O 起始序号] [-s 计数] [-&gt;
 bind [-lpsvPSVX] [-m keymap] [-f file&gt;  popd [-n] [+N | -N]
 break [n]                               printf [-v var] 格式 [参数]
 builtin [shell 内建 [参数 ...]]             pushd [-n] [+N | -N | 目录]
 caller [表达式]                            pwd [-LP]
 case 词 in [模式 [| 模式]...) 命令 ;;]... es&gt;         read [-ers] [-a 数组] [-d 分隔符] [-i 缓冲区&gt;
 cd [-L|[-P [-e]] [-@]] [dir]            readarray [-n 计数] [-O 起始序号] [-s 计数] &gt;
 command [-pVv] 命令 [参数 ...]              readonly [-aAf] [名称[=值] ...] 或 reado&gt;
 compgen [-abcdefgjksuv] [-o 选项]  [-A &gt;    return [n]
 complete [-abcdefgjksuv] [-pr] [-DE] &gt;  select NAME [in 词语 ... ;] do 命令; don&gt;
 compopt [-o|+o 选项] [-DE] [名称 ...]       set [--abefhkmnptuvxBCHP] [-o 选项名] [&gt;
 continue [n]                            shift [n]
 coproc [名称] 命令 [重定向]                    shopt [-pqsu] [-o] [选项名 ...]
 declare [-aAfFgilnrtux] [-p] [name[=v&gt;  source 文件名 [参数]
 dirs [-clpv] [+N] [-N]                  suspend [-f]
 disown [-h] [-ar] [任务声明 ...]            test [表达式]
 echo [-neE] [参数 ...]                    time [-p] 管道
 enable [-a] [-dnps] [-f 文件名] [名称 ...]&gt;       times
 eval [参数 ...]                           trap [-lp] [[参数] 信号声明 ...]
 exec [-cl] [-a 名称] [命令 [参数 ...]] [重定向&gt;        true
 exit [n]                                type [-afptP] 名称 [名称 ...]
 export [-fn] [名称[=值] ...] 或 export -p&gt;      typeset [-aAfFgilrtux] [-p] 名称[=值] .&gt;
 false                                   ulimit [-SHabcdefilmnpqrstuvxT] [lim&gt;
 fc [-e 编辑器名] [-lnr] [起始] [终结] 或 fc -s&gt;          umask [-p] [-S] [模式]
 fg [任务声明]                               unalias [-a] 名称 [名称 ...]
 for 名称 [in 词语 ... ] ; do 命令; done        unset [-f] [-v] [-n] [name ...]
 for (( 表达式1; 表达式2; 表达式3 )); do 命令; do&gt;           until 命令; do 命令; done
 function 名称 { 命令 ; } 或 name () { 命令 ;&gt;       variables - 一些 shell 变量的名称和含义
 getopts 选项字符串 名称 [参数]                   wait [-n] [id ...]
 hash [-lr] [-p 路径名] [-dt] [名称 ...]       while 命令; do 命令; done
 help [-dms] [模式 ...]                    { 命令 ; }
</code></pre><p>Now, I brought out my question :</p><p><strong>Q</strong>: Rename the css suffix all current directory file <code>.css</code> to <code>.scss</code> and underscore the file prefix.</p><p><strong>A</strong>: <code>for file in *.css ; do mv &quot;$file&quot; &quot;_\${file%.css}.scss&quot; ; done</code></p><p>About the syntax, you can have a look at the chapter <code>2.6.2 Parameter Expansion</code>.</p><p>...</p>`,16),e("p",{"parameter%[word]":""},"$",-1),e("p",null,[e("strong",null,"Remove Smallest Suffix Pattern"),t(". The word shall be expanded to produce a pattern. The parameter expansion shall then result in parameter, with the smallest portion of the suffix matched by the pattern deleted. If present, word shall not begin with an unquoted '%'.")],-1),e("p",{"parameter%%[word]":""},"$",-1),e("p",null,[e("strong",null,"Remove Largest Suffix Pattern"),t(". The word shall be expanded to produce a pattern. The parameter expansion shall then result in parameter, with the largest portion of the suffix matched by the pattern deleted.")],-1),e("p",{"parameter#[word]":""},"$",-1),e("p",null,[e("strong",null,"Remove Smallest Prefix Pattern"),t(". The word shall be expanded to produce a pattern. The parameter expansion shall then result in parameter, with the smallest portion of the prefix matched by the pattern deleted. If present, word shall not begin with an unquoted '#'.")],-1),e("p",{"parameter##[word]":""},"$",-1),e("p",null,[e("strong",null,"Remove Largest Prefix Pattern"),t(". The word shall be expanded to produce a pattern. The parameter expansion shall then result in parameter, with the largest portion of the prefix matched by the pattern deleted.")],-1),e("p",null,"...",-1),e("p",null,"My question has been solved.",-1),e("p",null,"Good luck to you.",-1)])])}const g=n(l,[["render",i]]);export{c as __pageData,g as default};
