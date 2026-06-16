import SelectBox from '../SelectBox';
import { offenseCategories } from '../../../utils/dropdown';

interface Props {
    value?: string | object | null,
    rest?: any,
}

const OffenseCategoryDropdown = ({
    value = null,
    ...rest
}: Props) =>
    <SelectBox
        options={offenseCategories}
        value={
            typeof value === 'object'
                ? value
                : offenseCategories.find(obj => obj.value === value)
        }
        {...rest}
    />

export { offenseCategories };
export default OffenseCategoryDropdown;
