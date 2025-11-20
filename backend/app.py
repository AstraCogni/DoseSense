from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
from sympy import Rational

app = FastAPI(title="DoseSense API", version="0.3.0")


@app.get("/api/health")
def health():
    return {"ok": True, "app": "DoseSense", "version": "0.3.0"}


class VialToVolumeReq(BaseModel):
    have_mg: float  # total drug in vial (mg)
    per_ml: float   # total volume in vial (mL)
    want_mg: float  # ordered dose (mg)


@app.post("/api/dose/vial-to-volume")
def vial_to_volume(req: VialToVolumeReq):
    # Basic guard
    if req.have_mg <= 0 or req.per_ml <= 0 or req.want_mg <= 0:
        return {"error": "All values must be positive."}

    # Core math using exact rationals
    ml = Rational(req.want_mg) * Rational(req.per_ml, req.have_mg)
    ml_float = float(ml)

    # Clean DA chain (no cancellation)
    latex_raw = (
        rf"\text{{mL}} = {req.want_mg}\,\mathrm{{mg}}"
        rf"\times \frac{{{req.per_ml}\,\mathrm{{mL}}}}{{{req.have_mg}\,\mathrm{{mg}}}}"
        rf" \;=\; {ml_float:.3f}\,\mathrm{{mL}}"
    )

    # DA chain with unit-only cancellation
    latex_canceled = (
        rf"\text{{mL}} = {req.want_mg}\,\cancel{{\mathrm{{mg}}}}"
        rf"\times \frac{{{req.per_ml}\,\mathrm{{mL}}}}{{{req.have_mg}\,\cancel{{\mathrm{{mg}}}}}}"
        rf" \;=\; {ml_float:.3f}\,\mathrm{{mL}}"
    )

    # Stepwise explanation (for Show Steps)
    h = req.have_mg
    p = req.per_ml
    w = req.want_mg

    step1 = (
        rf"\text{{Vial label: }} {h}\,\mathrm{{mg}} \rightarrow {p}\,\mathrm{{mL}}"
    )
    step2 = (
        rf"\text{{Order: }} {w}\,\mathrm{{mg}} \rightarrow x\,\mathrm{{mL}}"
    )
    step3 = (
        rf"x\,\mathrm{{mL}} = {w}\,\mathrm{{mg}}"
        rf"\times \frac{{{p}\,\mathrm{{mL}}}}{{{h}\,\mathrm{{mg}}}}"
    )
    step4 = (
        rf"x\,\mathrm{{mL}} = {w}\,\cancel{{\mathrm{{mg}}}}"
        rf"\times \frac{{{p}\,\mathrm{{mL}}}}{{{h}\,\cancel{{\mathrm{{mg}}}}}}"
    )
    step5 = (
        rf"x\,\mathrm{{mL}} = {ml_float:.3f}\,\mathrm{{mL}}"
    )

    latex_steps = [step1, step2, step3, step4, step5]

    # Reasonableness check text
    reason = ""
    if w < h:
        reason = (
            f"Ordered dose ({w:g} mg) is smaller than the vial dose ({h:g} mg), "
            f"so you should expect less than the vial volume ({p:g} mL). "
            f"{ml_float:.3f} mL fits that."
        )
    elif w == h:
        reason = (
            f"Ordered dose ({w:g} mg) equals the vial dose ({h:g} mg), "
            f"so you should expect the full vial volume ({p:g} mL). "
            f"{ml_float:.3f} mL matches that."
        )
    else:  # w > h
        reason = (
            f"Ordered dose ({w:g} mg) is greater than the vial dose ({h:g} mg). "
            f"In practice you would use multiple vials. "
            f"This calculation shows the total mL needed across vials: {ml_float:.3f} mL."
        )

    return {
        "ml_to_draw": ml_float,
        "setup_human": f"{w} mg × ({p} mL / {h} mg) → {ml_float:.3f} mL",
        "latex_raw": latex_raw,
        "latex_canceled": latex_canceled,
        "latex_steps": latex_steps,
        "reason_check": reason,
    }


app.mount("/", StaticFiles(directory="../frontend", html=True), name="frontend")
