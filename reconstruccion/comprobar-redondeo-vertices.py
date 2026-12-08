#!/usr/bin/env python3
"""Acota el área del polígono A–G con redondeo independiente de ±0,5 m."""
import csv
from fractions import Fraction
from itertools import product
from pathlib import Path


def area_con_signo(puntos):
    """Los puntos están expresados en unidades de medio metro."""
    cruzados = sum(
        x * y_sig - x_sig * y
        for (x, y), (x_sig, y_sig) in zip(puntos, puntos[1:] + puntos[:1])
    )
    return Fraction(cruzados, 8)  # 1/2 por el área y 1/4 por la escala.


def main():
    ruta = Path(__file__).with_name("vertices-1996-1998.csv")
    with ruta.open(encoding="utf-8", newline="") as archivo:
        filas = list(csv.DictReader(archivo))
    if [fila["vertice"] for fila in filas] != list("ABCDEFG"):
        raise ValueError("Se esperaban los vértices A–G en orden.")

    def coordenadas(anio):
        return [(int(fila[f"utm_x_{anio}_m"]), int(fila[f"utm_y_{anio}_m"]))
                for fila in filas]

    puntos = coordenadas(1996)
    if puntos != coordenadas(1998):
        raise ValueError("Las coordenadas de ambos años no coinciden.")

    origen_x, origen_y = puntos[0]
    centros = [(2 * (x - origen_x), 2 * (y - origen_y)) for x, y in puntos]
    esquinas = [[(x + dx, y + dy) for dx, dy in product((-1, 1), repeat=2)]
                for x, y in centros]
    areas = [area_con_signo(caso) for caso in product(*esquinas)]
    menor, mayor = min(areas), max(areas)
    if menor <= 0 <= mayor:
        raise ValueError("El área con signo no conserva su signo.")
    minimo, maximo = sorted((abs(menor), abs(mayor)))
    impresa = abs(area_con_signo(centros))
    declarada = 132106
    print(f"Combinaciones: {len(areas)}")
    print(f"Área con coordenadas impresas: {impresa} m²")
    print(f"Mínimo: {minimo} m²; máximo: {maximo} m²")
    print(f"Área declarada menos máximo: {declarada - maximo} m²")


if __name__ == "__main__":
    main()
