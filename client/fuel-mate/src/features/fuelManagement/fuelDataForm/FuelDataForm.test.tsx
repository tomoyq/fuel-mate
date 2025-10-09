import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { FuelDataForm } from './FuelDataForm';

describe('FuelDataForm', () => {
    const setUp = async () => {
        render(<FuelDataForm />);

        // 各要素の取得
        const fuelEconomyField = screen.getByPlaceholderText('例: 15.2') as HTMLInputElement;
        const remainingFuelField = screen.getByPlaceholderText('例: 5') as HTMLInputElement;
        const tankCapacityField = screen.getByPlaceholderText('例: 50') as HTMLInputElement;
        const button = screen.getByRole('button') as HTMLButtonElement;
        
        return {fuelEconomyField, remainingFuelField, tankCapacityField, button}
    };

    test('フォーム送信成功', async () => {
        const {fuelEconomyField, remainingFuelField, tankCapacityField, button} = await setUp()

        // フォーム送信に必要な各要素に値を追加
        fireEvent.change(fuelEconomyField, { target: { value: '13.4' } });
        fireEvent.change(remainingFuelField, { target: { value: '3' } });
        fireEvent.change(tankCapacityField, { target: { value: '50' } });

        // 値が追加されているかテスト
        expect(fuelEconomyField.value).toBe('13.4');
        expect(remainingFuelField.value).toBe('3');

        // フォームの登録のボタンを押下する動作
        userEvent.click(button);

        // フォームの送信が完了した場合はフィールドの値は空になっている
        await waitFor(() => {
            expect(fuelEconomyField.value).toBe('');
            expect(remainingFuelField.value).toBe('');
        });
    });
    test('バリデーションエラー', async () => {
        const {fuelEconomyField, remainingFuelField, button} = await setUp()

        // 数字以外の値を入力
        fireEvent.change(fuelEconomyField, { target: { value: 'error' } });
        
        userEvent.click(button);

        // エラーメッセージが表示されている
        await waitFor(() => {
            const fuelEconomyErrorMessages = screen.getByText('有効な数字を入力してください。');
            //未入力欄のエラーメッセージ
            const requiredErrorMessages = screen.getAllByText('1以上の整数で入力してください。');

            expect(fuelEconomyErrorMessages).toBeInTheDocument();
            //未入力は２つある
            expect(requiredErrorMessages.length).toBe(2);            
        });
    });
});