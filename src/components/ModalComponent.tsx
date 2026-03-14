import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import type { ReactNode } from 'react';

type ModalComponentProps = {
  show: boolean;
  onClose: () => void;
  title?: string;
  children?: ReactNode;
  okText?: string;
};

function ModalComponent({ show, onClose, title = 'Сообщение', children, okText = 'Ок' }: ModalComponentProps) {
  return (
    <Modal show={show} onHide={onClose} centered>
      <Modal.Header closeButton>
        <Modal.Title className="w-100 text-center">{title}</Modal.Title>
      </Modal.Header>
      <Modal.Body style={{ textAlign: 'center' }}>{children}</Modal.Body>
      <Modal.Footer className="w-100 justify-content-center">
        <Button variant="primary" onClick={onClose}>
          {okText}
        </Button>
      </Modal.Footer>
    </Modal>
  );
}

export default ModalComponent;