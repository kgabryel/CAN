import { MatDialogConfig } from '@angular/material/dialog';

export const dialogConfig = (data: unknown = undefined): MatDialogConfig => {
  const configData: MatDialogConfig = {
    maxWidth: '90vw',
    width: '420px',
  };

  if (data !== undefined) {
    configData.data = data;
  }

  return configData;
};
