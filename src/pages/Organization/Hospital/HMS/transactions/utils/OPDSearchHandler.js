import { useCallback, useEffect, useState } from 'react';
import { getCurrentDateTime, request, toast } from '../../../../../../utils';
import { IconButton, Stack, Typography } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { Table } from '../../../../../../components';

const TABLE_HEADER = [
  { header: 'UHID No.', accessor: 'uhid' },
  { header: 'Patient Name', accessor: (row) => `${row.first_name} ${row.last_name}` },
  { header: 'Mobile No.', accessor: 'address.mobile' },
  { header: 'Doctor', accessor: 'consultant.name' },
  { header: 'Address', accessor: 'address.address' }
];

export const OPDSearchHandler = ({ onClose, onAdd }) => {
  const [opdSearchList, setOpdSearchList] = useState([]);

  const getOPDSearchDetailList = useCallback(async () => {
    const response = await request('/patient-registeration-list', { method: 'GET' });
    if (response?.success) {
      setOpdSearchList(response.data || []);
    } else {
      toast('Failed to load Patient list');
    }
  }, []);

  useEffect(() => {
    getOPDSearchDetailList();
  }, [getOPDSearchDetailList]);

  return (
    <>
      <Stack
        direction="row"
        spacing={2}
        alignItems="center"
        justifyContent="space-between"
        borderBottom="1px solid"
        borderColor="grey.300"
      >
        <Typography variant="h4" fontWeight="bold">
          Patient Registeration Search
        </Typography>
        <IconButton onClick={onClose}>
          <CloseIcon color="error" fontSize="large" />
        </IconButton>
      </Stack>
      <Table
        sx={{ mt: 1 }}
        columns={TABLE_HEADER}
        data={opdSearchList}
        onRowClick={(row) => {
          onAdd(row.uhid);
          onClose();
        }}
      />
    </>
  );
};
