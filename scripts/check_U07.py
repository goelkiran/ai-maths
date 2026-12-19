"""Recomputes the numbers in Unit 7. Run: python check_U07.py"""
from math import *
from common import Checks, page_code, ok
t = Checks(); d = lambda f, x, h=1e-5: (f(x+h)-f(x-h))/(2*h); s = lambda x: 1/(1+exp(-x)); C = lambda a, b: abs(a-b) < 1e-6
t('stone', C(9.8*2,19.6) and C(4.9*(2.1**2-4)/.1,20.09)); t('coffee', C(d(lambda x: 20+70*exp(-.07*x),0),-4.9) and round(4.9*exp(-.7),1) == 2.4); t('sigmoid', C(d(s,0),.25) and .9e-6 < .25**10 < 1e-6)
t('P1', abs(((2+1e-6)**2-4)/1e-6-4) < 1e-4); t('P2', 3*2+2 == 8 == 4+4 and 16+4 != 18); t('P3', C(d(lambda x: (x*x+1)/(x+3),1),3/8) and C(d(lambda x: (2*x*x-1)**5,1),20))
t('P4', .5*1 == 1-.5); x = 1.3
for f, g in ((lambda x: x*x*log(x), lambda x: 2*x*log(x)+x),(lambda x: exp(x)/x**2, lambda x: exp(x)*(x-2)/x**3),(lambda x: (5*x-4)**10/1e4, lambda x: 50*(5*x-4)**9/1e4),(lambda x: log(3*x+1), lambda x: 3/(3*x+1)),(lambda x: x*exp(-x*x), lambda x: (1-2*x*x)*exp(-x*x)),(sqrt, lambda x: 1/(2*sqrt(x))),(lambda x: (x*x+1)**x, lambda x: (x*x+1)**x*(log(x*x+1)+2*x*x/(x*x+1))),(tanh, lambda x: 1-tanh(x)**2),(lambda x: x*s(x), lambda x: s(x)+x*s(x)*(1-s(x)))): t('deriv', abs(d(f,x)-g(x)) < 1e-5)
k = log(7/5)/5; t('P10', round(k,4) == .0673 and C(20+70*exp(-5*k),70) and round(70*k,1) == 4.7); F = lambda x: x*s(x); t('P11', C(d(F,0),.5) and abs(F(40)-40) < 1e-9 and abs(F(-40)) < 1e-9)
out = page_code('U07_Limits_Derivatives'); t('code', '0.25 0.25' in out and '-0.25' in out and '[3.5, 2.1, 2.01]' in out); t.done('U07')
