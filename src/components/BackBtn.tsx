import Button from 'react-bootstrap/Button';

type Props = {
    onClick?: () => void;
    disabled?: boolean;
};

export const BackBtn = ({ onClick, disabled }: Props) => {
    return (
        <Button variant="outline-secondary" onClick={onClick} disabled={disabled}>
            Назад
        </Button>
    );
};