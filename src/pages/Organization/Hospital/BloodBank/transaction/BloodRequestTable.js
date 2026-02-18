import React from 'react';
import {
  Button,
  Table as MuiTable,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  styled
} from '@mui/material';
import { dateFormatter, getReccurssiveObjectKeys } from '../../../../../utils';

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  padding: theme.spacing(0.9),
  whiteSpace: 'nowrap',
  fontSize: '15px',
  fontWeight:500
}));

export const BloodRequestTable = ({
  data,
  columns,
  onRowClick,
  containerSX,
  sx,
  showInputField,
  handleInputChange,
  showOk
}) => {
  return (
    <TableContainer sx={{ maxHeight: '259px', overflowY: 'auto', ...containerSX }}>
      <MuiTable sx={sx}>
        <TableHead>
          <TableRow sx={{ backgroundColor: 'lightblue' }}>
            {showOk && (
              <StyledTableCell key="ok-cell" sx={{ fontWeight: 'bold' }}>
                Edit
              </StyledTableCell>
            )}
            <StyledTableCell key="sr.no.-cell" sx={{ fontWeight: 'bold' }}>
              Sr. No.
            </StyledTableCell>
            {columns.map((column, index) => (
              <StyledTableCell sx={{ fontWeight: 'bold' }} key={`header-cell-${index}`}>
                {column.header}
              </StyledTableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {data.map((row, rowIndex) => (
            <TableRow
              {...(onRowClick && {
                onClick: () => {
                  onRowClick(row);
                }
              })}
              sx={{
                backgroundColor: rowIndex % 2 ? 'grey.200' : 'none',
                cursor: onRowClick ? 'pointer' : 'default',
                '&:hover': {
                  backgroundColor: 'grey.300'
                },
                transition: 'all 0.1s ease-in',
                '&:hover': { backgroundColor: 'grey.300' } // Hover effect
              }}
              key={rowIndex}
            >
              <StyledTableCell key={`${row._id}-cell0`}>{rowIndex + 1}</StyledTableCell>
              {columns.map(({ header, accessor, sx }, colIndex) => (
                <StyledTableCell sx={sx} key={`${row._id}-cell${colIndex + 1}`}>
                  {header === 'Exp Date' && showInputField ? (
                    <TextField
                      name="exp_date"
                      value={row?.[header] || ''}
                      onChange={(e) => {
                        handleInputChange(e, row._id, header); // Continue with the input change if valid
                      }}
                      type="month"
                      variant="outlined"
                      size="small"
                      sx={{
                        width: '120px',
                        '& .MuiOutlinedInput-input': {
                          padding: '4px 8px'
                        },
                        '& .MuiInputBase-root': {
                          padding: '0px'
                        }
                      }}
                    />
                  ):header === 'Batch No' && showInputField ? (
                    <TextField
                      name="batch_no"
                      value={row?.[header] || ''}
                      onChange={(e) => {
                        handleInputChange(e, row._id, header); // Continue with the input change if valid
                      }}
                      variant="outlined"
                      size="small"
                      sx={{
                        width: '80px',
                        '& .MuiOutlinedInput-input': {
                          padding: '4px 8px'
                        },
                        '& .MuiInputBase-root': {
                          padding: '0px'
                        }
                      }}
                    />
                  ):header === 'Serial No' && showInputField ? (
                    <TextField
                      name="serial_no"
                      value={row?.[header] || ''}
                      onChange={(e) => {
                        handleInputChange(e, row._id, header); // Continue with the input change if valid
                      }}
                      variant="outlined"
                      size="small"
                      sx={{
                        width: '80px',
                        '& .MuiOutlinedInput-input': {
                          padding: '4px 8px'
                        },
                        '& .MuiInputBase-root': {
                          padding: '0px'
                        }
                      }}
                    />
                  ):header === 'Rate' && showInputField ? (
                    <TextField
                      name="rate"
                      value={row?.[header] || ''}
                      onChange={(e) => {
                        handleInputChange(e, row._id, header); // Continue with the input change if valid
                      }}
                      variant="outlined"
                      size="small"
                      type="number"
                      sx={{
                        width: '80px',
                        '& .MuiOutlinedInput-input': {
                          padding: '4px 8px'
                        },
                        '& .MuiInputBase-root': {
                          padding: '0px'
                        }
                      }}
                    />
                  ): typeof accessor === 'function' ? (
                    accessor(row) || '0'
                  ) : (
                    <>
                      {header === 'Created At' || header === 'Date'
                        ? dateFormatter(getReccurssiveObjectKeys(row, accessor)) || '-'
                        : getReccurssiveObjectKeys(row, accessor) || '0'}
                    </>
                  )}
                </StyledTableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </MuiTable>
    </TableContainer>
  );
};
