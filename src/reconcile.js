const localOwnership = { NAVERZ: 42.5 };
const dartDisclosure = { NAVERZ: 41.8 };

export function compareOwnership(companyCode) {
  const local = localOwnership[companyCode] ?? 0;
  const dart = dartDisclosure[companyCode] ?? 0;
  return { companyCode, local, dart, delta: local - dart, status: Math.abs(local - dart) > 0.1 ? "mismatch" : "ok" };
}
