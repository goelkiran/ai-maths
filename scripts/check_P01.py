"""Recomputes the numbers in Unit P1. Run: python check_P01.py"""
import numpy as np
from fractions import Fraction as F
from math import comb, sqrt, erf
from common import Checks, page_code, ok
t = Checks()
def I(c, a, b): return sum(F(k)*(F(b)**(n+1)-F(a)**(n+1))/(n+1) for n, k in enumerate(c))   # integral of c0 + c1 x + c2 x^2 ...
k = F(2,9); t('worked', I([0,k],0,3) == 1 and I([0,0,k],0,3) == 2 and I([0,0,0,k],0,3) == F(9,2) and I([0,k],0,2) == F(4,9) and round(sqrt(.5),2) == .71)
def mv(p): m = sum(i*q for i, q in enumerate(p)); return sum(p), m, sum(i*i*q for i, q in enumerate(p))-m*m
t('picture', ok(mv([.1,.25,.3,.2,.1,.05]),[1,2.1,1.69]) and ok(73+46*2.1,169.6) and ok(430+70*2,570)); t('P1', ok(mv([.5,.25,.15,.07,.03]),[1,.88,1.1856]) and round(sqrt(1.1856),2) == 1.09); t('P4', ok([2*.88+5,4*1.1856],[6.76,4.7424]) and round(2*sqrt(1.1856),2) == 2.18)
t('gas', abs(sqrt(3*1.380649e-23*300/4.65e-26)-517) < 1); r = np.random.default_rng(0); t('attention', abs(np.var((r.normal(size=(40000,64))*r.normal(size=(40000,64))).sum(1))-64) < 2); p, x = .9, 3.; t('dropout', ok(p*(x/p)**2-x*x, x*x*(1-p)/p))
t('P2', ok(mv([comb(3,i)/8 for i in range(4)]),[1,1.5,.75])); t('P3', I([0,2],0,1) == 1 and I([0,0,1],0,1) == F(1,3)); c = F(3,4)
t('P5', I([0,2*c,-c],0,2) == 1 == I([0,0,2*c,-c],0,2) and I([0,0,0,2*c,-c],0,2) == F(6,5) and I([0,2*c,-c],0,F(1,2)) == F(5,32)); D = np.array([[1,2],[3,3],[4,7],[8,8]]); t('P6', ok(np.cov(D.T,bias=True),[[6.5,5.75],[5.75,6.5]]) and round(5.75/6.5,3) == .885)
w = np.linspace(0,1,1001); V = 4*w**2+(1-w)**2; t('P8', ok([w[V.argmin()],V.min()],[.2,.8])); b = F(1,2); o = []
for _ in range(2): b = F(6,10)*b/(F(6,10)*b+F(3,10)*(1-b)); o.append(b)
t('P9', o == [F(2,3),F(4,5)]); t('gauss', round(erf(1/sqrt(2)),2) == .68 and round(erf(2/sqrt(2)),2) == .95); out = page_code('P01_Probability_Basics'); t('code', 'total 1.0  mean 2.0  variance 0.5' in out and 'simulated 2.0 0.5' in out); t.done('P01')
