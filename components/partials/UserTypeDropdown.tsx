import SelectBox from '../../components/partials/SelectBox';
import { userTypes } from '../../utils/dropdown';

interface Props {
    className?: string,
    onChange?: Function,
    options?: object,
    value?: object,
    hasError?: boolean,
    isRequired?: boolean, 
    isDisabled?: boolean, 
}

export default ({
    className = '',
    onChange = () => void 0,
    value,
    hasError,
    isRequired = true,
    isDisabled = false,
}: Props) => 
    <SelectBox
        className={className}
        options={userTypes}
        value={value}
        onChange={onChange}
        hasError={hasError}
        isRequired={isRequired}
        isDisabled={isDisabled}
    />
