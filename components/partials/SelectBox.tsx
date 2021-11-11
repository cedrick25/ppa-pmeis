import Select from 'react-select';
import makeAnimated from 'react-select/animated';
import cn from 'classnames';

interface Props {
    id?: string,
    className?: string,
    onChange?: Function,
    placeholder?: string,
    options?: object,
    value?: object,
    hasError?: boolean,
    isDisabled?: boolean, 
    rest?: any,
}

export default ({
    id,
    className = '',
    onChange = () => void 0,
    placeholder = 'Select...',
    options,
    value,
    hasError,
    isDisabled = false, 
    ...rest
}: Props) => {
    const animatedComponents = makeAnimated();

    return (
        <Select
            inputId={id}
            isClearable={true}
            components={animatedComponents}
            options={options}
            className={cn(
                'rounded-md shadow', 
                className,
            )}
            isDisabled={isDisabled}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            styles={{
                control: (styles, state) => ({
                    ...styles,
                    borderWidth: '2px',
                    borderStyle: 'solid',
                    borderColor: state.isFocused 
                        ? '#34D399' 
                        : (
                            hasError 
                                ? '#F87171' 
                                : (
                                    isDisabled 
                                        ? '#F9FAFB' 
                                        : 'white'
                                )
                        ),
                    backgroundColor: isDisabled 
                        ? '#F9FAFB' 
                        : 'white',
                    borderRadius: '0.375rem',
                    boxShadow: 'none',
                    padding: '0 0.125rem',
                    ':hover': {
                        borderColor: state.isFocused 
                            ? '#34D399' 
                            : (
                                hasError 
                                    ? '#F87171' 
                                    : (
                                        isDisabled 
                                            ? '#F9FAFB' 
                                            : 'white'
                                    )
                            ),
                        backgroundColor: isDisabled 
                            ? '#F9FAFB' 
                            : 'white',
                    },
                }),
            }}
            {...rest}
        />
    );
}
