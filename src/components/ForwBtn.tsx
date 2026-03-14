import Button from 'react-bootstrap/Button';

type Props = {
    onClick?: () => void;
    disabled?: boolean;
};

export const ForwBtn = ({ onClick, disabled }: Props) => {
    return (
        <Button variant="primary" onClick={onClick} disabled={disabled}>
            Далее
        </Button>
    );
};