create database UCHEBKA3laba;
go

use UCHEBKA3laba;
go

create table Roles(
	ID_role int primary key identity(1,1),
	UserRole varchar(50) not null
);

insert into Roles(UserRole) values
	('Администратор'),
	('Покупатель')

create table Users(
	ID_user int primary key identity(1,1),
	Role_ID int not null,
	FirstName varchar(50) not null,
	MiddleName varchar(50) null,
	LastName varchar(50) not null,
	Email varchar(100) not null unique,
	Password varchar(255) not null,
	foreign key (Role_ID) references Roles (ID_role)
);

insert into Users(Role_ID, FirstName, MiddleName, LastName, Email, Password) values
	(1, 'Эд', 'Том', 'Белл', 'admin@email.com', 'aaa'),
	(2, 'Антон', null, 'Чигур', 'user1@email.com', '111'),
	(2, 'Андрей', 'Андреевич', 'Кулькин', 'use21@email.com', '222'),
	(2, 'Мария', 'Евгеньевна', 'Коробкина', 'user3@email.com', '333'),
	(2, 'Кирилл', null, 'Жарков', 'user4@email.com', '444')


create table Services(
	ID_service int primary key identity(1,1),
	ServiceName varchar(50) not null,
	Description varchar(200) not null,
	Duration int not null,
	ServicePrice decimal(10,2) not null
);

insert into Services(ServiceName, Description, Duration, ServicePrice) values
	('Стрижка налысо', 'Идеальный вариант для жаркой погоды', 30, 400),
	('Мытье головы', 'Профессиональное очищение головы', 20, 500),
	('Покрасить волосы', 'Огромный ассортимент на любой вкус', 60, 1000),
	('Маникюр', 'Унисекс процедура ухода за ногтями и кожей рук', 60, 500),
	('Депиляция', 'Профессиональное вырывание волос', 60, 800)

create table Appointments(
	ID_appointment int primary key identity(1,1),
	User_ID int not null,
	Service_ID int not null,
	AppointmentTime datetime not null,
	foreign key (User_ID) references Users (ID_user),
	foreign key (Service_ID) references Services (ID_service)
);

insert into Appointments(User_ID, Service_ID, AppointmentTime) values
	(2, 1, '22-02-2022 22:22:22'),
	(2, 2, '22-02-2022 22:25:22'),
	(3, 3, '12-04-2022 07:54:49'),
	(4, 4, '06-05-2022 14:31:27'),
	(5, 5, '19-07-2022 08:26:44')

create table Payments(
	ID_payment int primary key identity(1,1),
	Appointment_ID int not null,
	PaymentAmount decimal(10,2) not null,
	PaymentTime datetime not null,
	foreign key (Appointment_ID) references Appointments (ID_appointment)
);

insert into Payments(Appointment_ID, PaymentAmount, PaymentTime) values
	(1, 400, '22-02-2022 22:23:22'),
	(2, 500, '22-02-2022 22:26:22'),
	(3, 1000, '12-04-2022 07:55:49'),
	(4, 500, '06-05-2022 14:32:27'),
	(5, 800, '19-07-2022 08:27:44')