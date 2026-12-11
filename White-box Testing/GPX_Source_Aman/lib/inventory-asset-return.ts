type ReturnableUnit = {
  sku_code: string;
  asset_code: string | null;
  serial_number: string | null;
  on_hand: boolean;
};

export function findReturnableAsset<T extends ReturnableUnit>(
  units: T[], sku: string, assetCode: string, serialNumber: string,
): T | undefined {
  const code = assetCode.trim().toUpperCase();
  const serial = serialNumber.trim().toUpperCase();
  if (!code && !serial) return undefined;
  return units.find(unit => !unit.on_hand && unit.sku_code === sku &&
    (!code || unit.asset_code?.trim().toUpperCase() === code) &&
    (!serial || unit.serial_number?.trim().toUpperCase() === serial));
}
