const DATA: Record<string, { precautions: string[]; see_doctor: string }> = {
  fever: {
    precautions: [
      "Drink plenty of warm water and fluids",
      "Rest well",
      "Wear light clothing",
      "Use a lukewarm sponge",
    ],
    see_doctor: "Fever above 3 days, very high fever, a baby or pregnant person, or severe symptoms.",
  },
  diabetes: {
    precautions: [
      "Limit sugar and sweets",
      "Exercise regularly",
      "Take medicines as prescribed",
      "Check blood sugar regularly",
    ],
    see_doctor: "Very high or low sugar readings, or symptoms getting worse.",
  },
  cold: {
    precautions: ["Drink warm fluids", "Rest", "Steam inhalation", "Wash hands often"],
    see_doctor: "Symptoms beyond 7 days, trouble breathing, or high fever.",
  },
  cough: {
    precautions: ["Sip warm water", "Avoid dust and smoke", "Rest your voice"],
    see_doctor: "Cough beyond 2 weeks, blood in cough, or breathlessness.",
  },
};

export async function GET(req: Request) {
  const term = new URL(req.url).searchParams.get("term")?.toLowerCase().trim();
  const hit = term ? DATA[term] : undefined;
  if (!hit) {
    return Response.json({
      precautions: [],
      see_doctor: "No stored precautions for this. Advise seeing a doctor.",
    });
  }
  return Response.json({ symptom: term, ...hit });
}