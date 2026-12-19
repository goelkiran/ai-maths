"""Recomputes the numbers in Unit P2. Run: python check_P02.py"""
import numpy as np
from math import *
from common import Checks, page_code, ok
t = Checks(); sm = lambda z: np.exp(np.array(z)-max(z))/np.exp(np.array(z)-max(z)).sum(); H = lambda p: -(p*np.log(p)).sum(); KL = lambda p, q: (p*np.log(p/q)).sum(); r = np.random.default_rng(2)
for T, p, h in ((.5,[.87,.12,.02],.44),(1,[.67,.24,.09],.83),(2,[.51,.31,.19],1.02)): q = sm(np.array([2,1,0])/T); t('picture', ok(q,p,6e-3) and ok(H(q),h,6e-3)); print('  heights', (180*q).round(1)) if 0 else None
q = sm([3.,1,0,0]); t('worked', ok(q,[.810,.110,.040,.040],6e-4) and ok(-np.log(q),[.211,2.211,3.211,3.211],6e-4) and ok(-q*np.log(q),[.171,.242,.129,.129],6e-4) and round(H(q),3) == .672 and round(log(4),3) == 1.386)
t('atmosphere', round(1.380649e-23*288/(4.65e-26*9.81)/1000,1) == 8.7 and round(1/log(2),3) == 1.443); t('P1', ok(sm(np.log([1,2,5])),[1/8,2/8,5/8])); t('P2', H(np.array([1/2,1/4,1/8,1/8]))/log(2) == 1.75); t('P3', ok([-log(x) for x in (.5,.1,.01)],[.693,2.303,4.605],6e-4))
p, q = np.array([.5,.5]), np.array([.9,.1]); t('P4', ok([KL(p,q),KL(q,p)],[.511,.368],6e-4)); t('P6', ok(.5*.25*.1*.8,.01) and round(-log(.01)/4,3) == 1.151 and round(.01**-.25,2) == 3.16 and round((.5+.25+.1+.8)/4,2) == .41); t('P7', ok(sm([0.,-1])[1],.269,5e-4) and ok(sm([1000.,1001]),[.269,.731],5e-4))
for _ in range(20): a, b = r.dirichlet(np.ones(5),2); t('KL', KL(a,b) >= 0 and H(a) <= log(5))
x = np.linspace(-8,10,400001); n = lambda m, s: np.exp(-(x-m)**2/2/s/s)/s/sqrt(2*pi); d = x[1]-x[0]; g = n(1,.5); t('P10', ok((g*np.log(np.maximum(g,1e-300)/n(0,1))).sum()*d,.5*(1+.25-1-log(.25)),1e-5) and round(.5*(1+.25-1-log(.25)),3) == .818)
t('P11', round(H(np.array([.9,.05,.05])),3) == .394 and round(log(18),2) == 2.89); out = page_code('P02_Softmax_Entropy_KL'); t('code', '[0.81 0.11 0.04 0.04]' in out and '0.672' in out and '[0.211 2.211]' in out and '[0.269 0.731]' in out); t.done('P02')
