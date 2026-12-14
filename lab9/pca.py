import numpy as np
import pandas as pd

# Matrice annualizzata in pp² dalla tabella TRAIN del capitolo (4 decimali).
S = pd.read_csv("covarianza-train.csv", index_col=0)
sd = np.sqrt(np.diag(S))
C = S.to_numpy() / np.outer(sd, sd)
val, V = np.linalg.eigh(C)
val, V = val[::-1], V[:, ::-1]
for j in range(len(val)):
    if V[np.abs(V[:, j]).argmax(), j] < 0:
        V[:, j] *= -1
quota = 100 * val / val.sum()
expos = V.T @ (sd / len(sd))
risk = 100 * val * expos**2 / np.sum(val * expos**2)
assert np.allclose((V * val) @ V.T, C)
assert np.isclose(risk.sum(), 100)
print(pd.DataFrame({"autovalore": val, "quota PCA (%)": quota,
                    "rischio EW (%)": risk}, index=range(1, 6)))
print(pd.DataFrame(V, index=S.index, columns=range(1, 6)))
