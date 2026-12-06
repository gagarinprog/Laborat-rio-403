import re, json, sys
src = sys.argv[1]
LAWS = [
 ("l8080","Lei 8.080/1990","SUS","l8080.md",None),
 ("l8142","Lei 8.142/1990","SUS","l8142.md",None),
 ("d7508","Decreto 7.508/2011","SUS","d7508.md",None),
 ("lc141","LC 141/2012","SUS","lc141.md",None),
 ("d1232","Decreto 1.232/1994","SUS","d1232.md",None),
 ("cf","Constituição Federal","CONST","cf.md",(1,43,196,200)),
 ("l8745","Lei 8.745/1993","ADM","l8745.md",None),
 ("l13460","Lei 13.460/2017","ADM","l13460.md",None),
 ("l8112","Lei 8.112/1990","ADM","l8112.md",None),
]
art_re = re.compile(r'^\*\*Art\.\s*([0-9]+)(º|°|o)?(?:-([A-Z]))?\.?\*\*')
head_re = re.compile(r'^#{2,6}\s*(.+)$')
caps_re = re.compile(r'^[A-ZÀ-ÚÇ0-9 ,\-–—]{6,}$')
def artnum(m): return int(m.group(1))
out=[]
for key,name,area,fn,rng in LAWS:
    txt=open(f"{src}/{fn}",encoding="utf-8").read()
    if txt.startswith('---'):
        fm,body=txt.split('\n---',2)[0],txt.split('\n---',1)[1]
    else: fm,body='',txt
    meta={}
    for l in fm.splitlines():
        if ':' in l:
            k,v=l.split(':',1); meta[k.strip()]=v.strip().strip('"')
    body=body.split('# ATO DAS DISPOSI')[0]
    lines=[l.strip() for l in body.splitlines()]
    arts=[];cur=None;heads=[];started=False
    for l in lines:
        if not l or re.fullmatch(r'\d+',l): continue
        m=art_re.match(l)
        if m:
            started=True
            cur={"n":artnum(m),"id":m.group(0).strip('*').replace('**',''),"h":" · ".join(heads[-2:]),"t":[l]}
            arts.append(cur);continue
        h=head_re.match(l)
        if h and not l.startswith('# '):
            heads.append(h.group(1).strip());cur=None;continue
        if started and caps_re.match(l) and not re.match(r'^[IVXLC]+\s*[-–]',l) and len(l)<90:
            if cur is None or True:
                heads.append(l);cur=None;continue
        if cur is not None: cur["t"].append(l)
    # stop at signatures: drop trailing lines after last art that look like signature (Brasília,...)
    for a in arts:
        cut=[i for i,x in enumerate(a["t"]) if x.startswith('Brasília,')]
        if cut: a["t"]=a["t"][:cut[0]]
    if rng:
        arts=[a for a in arts if rng[0]<=a["n"]<=rng[1] or rng[2]<=a["n"]<=rng[3]]
    out.append({"key":key,"name":name,"area":area,"ementa":meta.get("ementa",""),"versao":meta.get("versao_texto","compilada (Planalto)") ,"baixado":meta.get("baixado_em","2026-10-20"),"fonte":meta.get("fonte","https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm"),"arts":arts})
    print(key,len(arts),file=sys.stderr)
# D1232 art 3-A from Decreto 12.218/2024
for L in out:
    if L["key"]=="d1232":
        i=[k for k,a in enumerate(L["arts"]) if a["n"]==3][0]
        L["arts"].insert(i+1,{"n":3,"id":"Art. 3º-A","h":L["arts"][i]["h"],"t":["**Art. 3º-A** Os editais de licitação e os contratos para a aquisição de bens manufaturados e serviços que utilizem recursos de que trata o art. 1º poderão prever a aplicação das margens de preferência estabelecidas nas resoluções da Comissão Interministerial de Contratações Públicas para o Desenvolvimento Sustentável – CICS, instituída pelo Decreto nº 11.890, de 22 de janeiro de 2024. *(Incluído pelo Decreto nº 12.218, de 11/10/2024)*"]})
        L["versao"]="original + art. 3º-A (Decreto 12.218/2024) inserido a partir do texto do decreto alterador"
    if L["key"]=="d7508":
        L["versao"]="original no acervo; único dispositivo alterado (art. 26, Decreto 11.161/2022) — conferir no Planalto"
json.dump(out,open(sys.argv[2],"w",encoding="utf-8"),ensure_ascii=False,separators=(',',':'))
