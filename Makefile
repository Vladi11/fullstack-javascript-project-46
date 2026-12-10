.PHONY: install test lint test-coverage publish link

install: # Установить зависимости проекта
	npm install

test: # Запустить тесты
	npm test

lint: # Проверить код линтером и проверить форматирование
	npm run lint

test-coverage: # Запустить тесты с проверкой порогов покрытия
	npm run test:coverage

publish: # Протестировать публикацию пакета (без реальной отправки в npm) и установить пакет в систему
	npm publish --dry-run
	npm link

link: # Установить пакет в систему
	npm link
