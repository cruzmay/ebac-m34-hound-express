import React from 'react';
import { Guide } from '../../types';
import {
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableHeader,
  TableBody,
  TableCell,
  ActionButton,
  TableWrapper,
} from './TrackingTable.styles';

interface TrackingTableProps {
  guides: Guide[];
  statusLabels: Record<string, string>;
  onEdit: (guide: Guide) => void;
  onDelete: (guideNumber: string) => void;
}

export const TrackingTable = ({
  guides,
  statusLabels,
  onEdit,
  onDelete,
}: TrackingTableProps): React.ReactElement => {
  return (
    <TableContainer>
      <h2>Lista de guías</h2>
      <TableWrapper>
      <Table>
        <TableHead>
          <TableRow>
            <TableHeader>Número de guía</TableHeader>
            <TableHeader>Estado actual</TableHeader>
            <TableHeader>Origen</TableHeader>
            <TableHeader>Destino</TableHeader>
            <TableHeader>Fecha de Actualización</TableHeader>
            <TableHeader>Acciones</TableHeader>
          </TableRow>
        </TableHead>
        <TableBody>
          {guides.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6} style={{ textAlign: 'center' }}>
                No hay guías registradas
              </TableCell>
            </TableRow>
          ) : (
            guides.map((guide) => (
              <TableRow key={guide.guideNumber}>
                <TableCell>{guide.guideNumber}</TableCell>
                <TableCell>{statusLabels[guide.status]}</TableCell>
                <TableCell>{guide.origin}</TableCell>
                <TableCell>{guide.destination}</TableCell>
                <TableCell>{guide.creationDate}</TableCell>
                <TableCell>
                  <ActionButton onClick={() => onEdit(guide)}>
                    Editar
                  </ActionButton>
                  <ActionButton
                    $variant="delete"
                    onClick={() => onDelete(guide.guideNumber)}
                  >
                    Eliminar
                  </ActionButton>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
      </TableWrapper>
    </TableContainer>
  );
};

