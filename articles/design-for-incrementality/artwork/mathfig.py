"""MathText source for the article’s eleven displayed equations.

The keys are shared with the proof obligations. Reproducible drawing and
verification of the underlying mathematical statements are separate checks.
"""
from io import BytesIO

import matplotlib
import pymupdf as fitz

matplotlib.use("Agg")
from matplotlib.font_manager import FontProperties
from matplotlib.mathtext import math_to_image

eqn = {
    'receipts': r'I(H)=\{i\mid i\;\mathrm{occurs\ in}\;H\},\qquad F(H)=\sum_{i\,\in\, I(H)} q(i)',
    'forget': r'M(H_1)=M(H_2)\quad\Longrightarrow\quad \forall Z,\; F(H_1\cdot Z)=F(H_2\cdot Z)',
    'invar': r'V(H,s)\;\equiv\; b=F(H)\;\wedge\;D=I(H),\qquad s=(b,D)',
    'step': r'V(\varepsilon,s_0)\qquad V(H,s)\;\Longrightarrow\; V(H\cdot x,\, U(s,x))',
    'update': r'U((b,D),x)=\left(b+q(x)\,\mathbf{1}_{x\notin D},\ D\cup\{x\}\right)',
    'vector': r'H_{<f}=\{(p,o,x)\in H\mid o<f_p\},\qquad f\preceq g\;\Leftrightarrow\;\forall p,\ f_p\leq g_p',
    'ready': r'\mathrm{Ready}(t)\;\Longrightarrow\;\mathrm{SamePrefix}(C,H)\wedge V(H_{<f},s)\wedge t\preceq f',
    'count': r'\sum_{n=0}^{6} 3^n = 1{,}093,\qquad \sum_{n=0}^{6}(n+1)\,3^n=7{,}108',
    'error': r'b_{\mathrm{final}}-F(H)=12\,\left|\left(I(P)\setminus D_{\mathrm{saved}}\right)\cap I(Z)\right|',
    'queue': r'L(t)=\max\{0,L_0+(\lambda-\mu)t\},\qquad T_{\rm catch}=\frac{L_0}{\mu-\lambda}\quad(\mu>\lambda)',
    'work': r'W_{\mathrm{rescan}}(n)=\sum_{k=1}^{n}k=\frac{n(n+1)}{2},\qquad W_{\mathrm{lookup}}(n)=n',
}


def render(destination):
    """Render with the same STIX glyphs and page geometry as the draft."""
    matplotlib.rcdefaults()
    settings = {"mathtext.fontset": "stix", "pdf.fonttype": 42, "font.family": "STIXGeneral"}
    with matplotlib.rc_context(settings):
        for key, expression in eqn.items():
            stream = BytesIO()
            math_to_image(
                "$" + expression + "$", stream, format="pdf",
                prop=FontProperties(size=16), color="#153949",
            )
            with fitz.open(stream=stream.getvalue(), filetype="pdf") as document:
                document.save(destination / (key + ".pdf"))
