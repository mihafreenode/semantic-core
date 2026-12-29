"""Editable ReportLab drawings. Coordinates are points from the top left.

The two versions of the frontier share one function so both states use the
same offsets, labels and positions. See rebuild.py for the export pipeline.
"""
from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfbase import pdfmetrics as fm
import math
navy='#183348';teal='#126b66';blue='#305d88';red='#aa4322';grey='#526977';faint='#bacecc'
mint='#e5f4ed';sky='#e9f2f9';peach='#fff0e4';paper='#f7f9f8';white='#ffffff';W=490


def start(name,h):
    global C,H
    H=h
    C=canvas.Canvas(str(folder/(name+'.pdf')),pagesize=(W,H))
    C.setLineCap(1);C.setLineJoin(1)


def end():
    C.showPage();C.save()


def lbl(x,y,text,font='Diag',size=11,color=navy,align='center'):
    C.setFont(font,size);C.setFillColor(HexColor(color))
    {'center':C.drawCentredString,'left':C.drawString,'right':C.drawRightString}[align](x,H-y,text)


def box(x,y,w,h,fill=None,stroke=None,r=5,sw=.95):
    if fill: C.setFillColor(HexColor(fill))
    if stroke: C.setStrokeColor(HexColor(stroke))
    C.setLineWidth(sw);C.roundRect(x,H-y-h,w,h,r,fill=int(bool(fill)),stroke=int(bool(stroke)))


def arrowhead(x1,y1,x2,y2,col,l=6):
    th=math.atan2(y2-y1,x2-x1)
    p=C.beginPath();p.moveTo(x2,H-y2)
    for a in [-.43,.43]:p.lineTo(x2-l*math.cos(th+a),H-y2+l*math.sin(th+a))
    p.close();C.setFillColor(HexColor(col));C.drawPath(p,fill=1,stroke=0)


def path(*ps,col=navy,sw=1.2,arrow=False,dash=False):
    C.setStrokeColor(HexColor(col));C.setLineWidth(sw)
    if dash:C.setDash(3,3)
    p=C.beginPath();p.moveTo(ps[0][0],H-ps[0][1])
    for a,b in ps[1:]: p.lineTo(a,H-b)
    C.drawPath(p,stroke=1,fill=0);C.setDash()
    if arrow:arrowhead(*ps[-2],*ps[-1],col,6.6)


def node(x,y,w,h,t,u,fill=mint,border=teal):
    box(x,y,w,h,fill,border,6)
    lbl(x+w/2,y+h/2-2,t,'DiagB',12.1,border)
    lbl(x+w/2,y+h/2+12,u,'Diag',10.3,navy)


def diagram_square():
    start('square',165)
    node(7,6,137,45,'History H','R17, R42',sky,blue)
    node(346,6,137,45,'History H · x','R17, R42, R17',sky,blue)
    node(7,112,137,45,'State S(H)','24   ·   {R17, R42}')
    node(346,112,137,45,'State S(H · x)','24   ·   {R17, R42}')
    path((145,28),(345,28),col=blue,arrow=True)
    lbl(245,20,'Append x = R17','DiagB',11,blue)
    path((75.5,52),(75.5,111),arrow=True)
    path((414.5,52),(414.5,111),arrow=True)
    lbl(85,77,'Rebuild','DiagB',11,navy,'left')
    lbl(85,90,'2 messages','Diag',10,grey,'left')
    lbl(405,77,'Rebuild','DiagB',11,navy,'right')
    lbl(405,90,'3 messages','Diag',10,grey,'right')
    path((145,134),(345,134),col=teal,arrow=True)
    lbl(245,126,'Update with x','DiagB',11,teal)
    lbl(245,150,'1 membership lookup','Diag',10,grey)
    lbl(245,75,'Both paths must','DiagI',12.1,teal)
    lbl(245,90,'end in the same state.','DiagI',12.1,teal)
    end()


def diag_frontier(done=False):
    start('finished' if done else 'frontier',174)
    X=69; step=86
    lbl(7,14,'Offset','DiagB',10.5,grey,'left')
    for j in range(4):lbl(X+step*j+37,14,str(j),'DiagM',11,navy)
    def row(y,t,arr,k):
        lbl(6,y+26,t,'DiagB',14,navy,'left')
        for j,(id,st) in enumerate(arr):
            x=X+step*j
            col,fill={'included':(teal,mint),'pending':(red,peach),'buffered':(blue,sky),'unread':(grey,paper)}[st]
            box(x,y,74,40,fill,col,4,.85)
            lbl(x+37,y+16,id,'DiagM',11.7,col);lbl(x+37,y+31,st,'Diag',10.1,col)
        x=X+k*step-6
        path((x,y-6),(x,y+46),col=navy,sw=2.3)
        arrowhead(x,y-12,x,y+1,navy,6.4)
        lbl(480,y+23,'f = '+str(k),'DiagB',12.7,navy,'right')
    if done: row(29,'P0',[(i,'included') for i in ['R17','R42','R17','R89']],4)
    else: row(29,'P0',[('R17','included'),('R42','pending'),('R17','buffered'),('R89','buffered')],1)
    row(90,'P1',[('R17','included'),('R17','included'),('R89','unread')],2)
    path((7,148),(483,148),col=faint,sw=.7)
    lbl(7,165,'After P0 / 1 finishes' if not done else 'Gap closed','DiagB',11,navy,'left')
    path((133,161),(163,161),col=teal,arrow=True)
    lbl(177,165,'f = (4, 2)','DiagM',11.6,teal,'left')
    lbl(483,165,'36 boxes from 3 distinct receipts','DiagB',11,teal,'right')
    end()


def diag_recovery():
    start('machine',219)
    C.setFillColor(HexColor(navy));C.circle(9,H-57,4.2,stroke=0,fill=1)
    path((14,57),(30,57),arrow=True)
    node(31,35,111,44,'Validate','check saved state',sky,blue)
    node(206,35,104,44,'Replay','commit a batch')
    node(384,35,100,44,'Ready','serve at f')
    node(31,150,111,43,'Rebuild','trusted history',sky,blue)
    node(206,150,104,43,'Blocked','report the gap',peach,red)
    path((143,57),(205,57),col=teal,arrow=True)
    lbl(174,49,'valid','DiagB',10.3,teal)
    path((311,57),(383,57),col=teal,arrow=True)
    lbl(347,49,'at target','DiagB',10.3,teal)
    path((230,34),(230,13),(284,13),(284,34),col=teal,arrow=True)
    lbl(294,16.3,'more input','Diag',10.2,teal,'left')
    path((62,80),(62,149),col=blue,arrow=True)
    lbl(54,101,'invalid,','Diag',9.8,blue,'right')
    lbl(54,113,'can','Diag',9.8,blue,'right')
    lbl(54,125,'rebuild','Diag',9.8,blue,'right')
    path((110,149),(110,80),col=blue,arrow=True)
    lbl(119,114,'rebuilt','Diag',10.1,blue,'left')
    path((142,71),(173,71),(173,171),(205,171),col=red,arrow=True)
    lbl(184,111,'no safe basis','DiagB',10.1,red,'left')
    path((434,80),(434,125),(285,125),(285,80),col=navy,arrow=True)
    lbl(360,118,'new target','Diag',10.2,navy)
    path((142,183),(205,183),col=red,arrow=True)
    lbl(172,199,'failed','Diag',10.2,red)
    lbl(330,161,'On interruption','DiagB',11.2,navy,'left')
    lbl(330,176,'Restart at Validate with','Diag',10.5,grey,'left')
    lbl(330,189,'the last committed state.','Diag',10.5,grey,'left')
    end()


def diag_replace():
    start('replacement',89)
    for j,(label,values) in enumerate([('Saved',['R17','R42','R17']),('Current',['R17','R89','R17','R42'])]):
        y=5+41*j
        lbl(6,y+20,label,'DiagB',11.4,navy,'left')
        for k,r in enumerate(values):
            x=72+k*78
            border,fill=(red,peach) if k==1 else (blue,sky) if k==3 else (teal,mint)
            box(x,y,62,31,fill,border,4)
            lbl(x+31,y+20,r,'DiagM',12,border)
            if k<len(values)-1:path((x+64,y+15),(x+76,y+15),col=grey,sw=.9,arrow=True)
        lbl(482,y+20,['24 boxes','36 boxes'][j],'DiagB',11.6,navy,'right')
    path((298,1),(298,83),col=navy,sw=1.3,dash=True)
    end()


def diag_lag():
    start('lag',163)
    x0=53; x1=342; top=14; bot=130
    def xy(x,y):return (x0+(x1-x0)*x/5,bot-(bot-top)*y/9000)
    for v in [0,3000,6000,9000]:
        x,y=xy(0,v);path((x,y),(x1,y),col=faint,sw=.55)
        lbl(x-8,y+3,f'{v:,}','DiagM',9.4,grey,'right')
    for i in range(6):
        x,y=xy(i,0);lbl(x,145,str(i),'DiagM',9.2,grey)
    lbl(194,159,'Minutes since restart','DiagB',10.3,navy)
    for v,co,s,sub in [(9000,red,'130 in / s','3,000 more waiting'),(6000,blue,'120 in / s','unchanged'),(0,teal,'100 in / s','caught up')]:
        path(xy(0,6000),xy(5,v),col=co,sw=2,dash=(v==6000))
        x,y=xy(5,v)
        C.setFillColor(HexColor(co));C.circle(x,H-y,3.2,stroke=0,fill=1)
        lbl(x+11,y+2,s,'DiagB',11.2,co,'left')
        lbl(x+11,y+15,sub,'Diag',10.2,grey,'left')
    lbl(55,10,'Records waiting','DiagB',10.1,navy,'left')
    end()


def render(destination, fonts):
    """Render the six diagrams as intermediate, single-page vector PDFs."""
    global folder
    folder = destination
    for alias, filename in [
        ("Diag", "DMSans_400Regular.ttf"),
        ("DiagB", "DMSans_700Bold.ttf"),
        ("DiagM", "DMMono_400Regular.ttf"),
        ("DiagI", "Lora_400Regular_Italic.ttf"),
    ]:
        fm.registerFont(TTFont(alias, str(fonts / filename)))
    diagram_square()
    diag_frontier()
    diag_frontier(True)
    diag_recovery()
    diag_replace()
    diag_lag()
